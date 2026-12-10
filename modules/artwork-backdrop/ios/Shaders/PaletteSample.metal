//
//  PaletteSample.metal
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

#include "BackdropCommon.h"

struct PaletteParams {
  float4 uv;
  float4 region;
};

// Must match BackdropShaders.paletteWidth / paletteHeight on the Swift side.
constant uint PALETTE_W = 24;
constant uint PALETTE_H = 12;

constexpr sampler paletteSampler(filter::linear, mip_filter::linear, address::clamp_to_edge);

static float3 srgbToLinear(float3 c) {
  c = saturate(c);
  float3 lo = c / 12.92;
  float3 hi = pow((c + 0.055) / 1.055, float3(2.4));
  return select(hi, lo, c <= 0.04045);
}

kernel void paletteSample(texture2d<float> tex [[texture(0)]],
                          device float4* out [[buffer(0)]],
                          constant PaletteParams& P [[buffer(1)]],
                          uint2 gid [[thread_position_in_grid]]) {
  if (gid.x >= PALETTE_W || gid.y >= PALETTE_H) return;
  float2 cell = (float2(gid) + 0.5) / float2(PALETTE_W, PALETTE_H);
  float2 heroUV = float2(cell.x, mix(P.region.x, P.region.y, cell.y));
  float2 uv = heroUV * P.uv.xy + P.uv.zw;
  float3 encoded = tex.sample(paletteSampler, uv, level(P.region.z)).rgb;
  out[gid.y * PALETTE_W + gid.x] = float4(srgbToLinear(encoded), 1.0);
}
