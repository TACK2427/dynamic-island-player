//
//  FullscreenTriangle.metal
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

#include "BackdropCommon.h"

vertex VOut backdropVertex(uint vid [[vertex_id]]) {
  float2 p = float2((vid << 1) & 2, vid & 2);
  VOut out;
  out.position = float4(p * 2.0 - 1.0, 0.0, 1.0);
  return out;
}
