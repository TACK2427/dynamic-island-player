//
//  Backdrop.metal
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

#include "BackdropCommon.h"

struct LayerParams {
  float4 uv;
  float4 lod;
};

struct Uniforms {
  float4 background;
  float4 geometry;
  float4 look;
  float4 extra;
  LayerParams a;
  LayerParams b;
};

constant float LEVEL_SIGMA = 0.866;

constexpr sampler trilinear(filter::linear, mip_filter::linear, address::mirrored_repeat);
constexpr sampler levelSampler(filter::linear, mip_filter::nearest, address::mirrored_repeat);

static float ign(float2 p) {
  return fract(52.9829189 * fract(dot(p, float2(0.06711056, 0.00583715))));
}

static float3 bsplineLevel(texture2d<float> tex, float2 uv, float lvl) {
  uint l = uint(lvl);
  float2 size = float2(tex.get_width(l), tex.get_height(l));
  float2 st = uv * size - 0.5;
  float2 i = floor(st);
  float2 f = st - i;
  float2 f2 = f * f;
  float2 f3 = f2 * f;
  float2 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0;
  float2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  float2 w2 = (1.0 + 3.0 * f + 3.0 * f2 - 3.0 * f3) / 6.0;
  float2 w3 = f3 / 6.0;
  float2 g0 = w0 + w1;
  float2 g1 = w2 + w3;
  float2 p0 = (i - 0.5 + w1 / g0) / size;
  float2 p1 = (i + 1.5 + w3 / g1) / size;
  return g0.y * (g0.x * tex.sample(levelSampler, p0, level(lvl)).rgb +
                 g1.x * tex.sample(levelSampler, float2(p1.x, p0.y), level(lvl)).rgb) +
         g1.y * (g0.x * tex.sample(levelSampler, float2(p0.x, p1.y), level(lvl)).rgb +
                 g1.x * tex.sample(levelSampler, p1, level(lvl)).rgb);
}

static float3 blurredAt(texture2d<float> tex, float2 uv, float sigma, float minLevel, float lastLevel) {
  float lvl = clamp(log2(max(sigma, 1e-4) / LEVEL_SIGMA), minLevel, lastLevel);
  float l0 = floor(lvl);
  float t = lvl - l0;
  float3 c = bsplineLevel(tex, uv, l0);
  if (t > 0.004) {
    c = mix(c, bsplineLevel(tex, uv, min(l0 + 1.0, lastLevel)), t);
  }
  return c;
}

static float3 layerColor(texture2d<float> tex, constant LayerParams& L, float2 heroUV, float sigmaPx) {
  float2 uv = heroUV * L.uv.xy + L.uv.zw;
  float3 sharp = tex.sample(trilinear, uv, level(L.lod.x)).rgb;
  if (sigmaPx < 0.05) {
    return sharp;
  }
  float3 soft = blurredAt(tex, uv, sigmaPx * L.lod.w, L.lod.x, L.lod.y);
  return mix(sharp, soft, saturate(sigmaPx * 0.5));
}

fragment float4 backdropFragment(VOut in [[stage_in]],
                                 constant Uniforms& U [[buffer(0)]],
                                 texture2d<float> texA [[texture(0)]],
                                 texture2d<float> texB [[texture(1)]]) {
  float2 p = in.position.xy;
  float2 heroUV = p / U.geometry.xy;

  float f = saturate((heroUV.y - U.look.x) / max(1.0 - U.look.x, 1e-3));
  float blurT = pow(f, U.extra.z);
  float colorT = smoothstep(U.extra.y, 1.0, f);

  float3 bg = U.background.rgb;
  float3 c = bg;
  float sigma = U.look.y * blurT;
  if (U.a.lod.z > 0.5) {
    c = layerColor(texA, U.a, heroUV, sigma);
  }
  if (U.b.lod.z > 0.5 && U.extra.x > 0.0) {
    c = mix(c, layerColor(texB, U.b, heroUV, sigma), U.extra.x);
  }

  float luma = dot(c, float3(0.2126, 0.7152, 0.0722));
  c = saturate(mix(float3(luma), c, mix(1.0, U.look.w, smoothstep(0.0, 0.7, f))));

  float topBand = 120.0 * U.geometry.z;
  float scrim = U.look.z * pow(1.0 - smoothstep(0.0, topBand, p.y), 2.0);
  c *= pow(1.0 - scrim, 1.0 / 2.2);

  c = mix(c, bg, colorT);

  return float4(c + (ign(p + 31.7) - 0.5) / 255.0, 1.0);
}
