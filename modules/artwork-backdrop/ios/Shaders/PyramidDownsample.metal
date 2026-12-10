//
//  PyramidDownsample.metal
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

#include "BackdropCommon.h"

constexpr sampler bilinear(filter::linear, address::mirrored_repeat);

fragment float4 pyramidDownsample(VOut in [[stage_in]],
                                  texture2d<float> src [[texture(0)]],
                                  constant float4& P [[buffer(0)]]) {
  float2 uv = in.position.xy * P.xy;
  float2 o = P.zw * (5.0 / 3.0);
  float3 c = 0.0;
  for (int j = -1; j <= 1; j++) {
    float wy = j == 0 ? 0.625 : 0.1875;
    for (int i = -1; i <= 1; i++) {
      float wx = i == 0 ? 0.625 : 0.1875;
      c += src.sample(bilinear, uv + float2(i, j) * o).rgb * (wx * wy);
    }
  }
  return float4(c, 1.0);
}
