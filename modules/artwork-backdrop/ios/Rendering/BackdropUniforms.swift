//
//  BackdropUniforms.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import Metal

struct BackdropUniforms {
  var background: SIMD4<Float>
  var geometry: SIMD4<Float>
  var look: SIMD4<Float>
  var extra: SIMD4<Float>
  var a: BackdropLayerParams
  var b: BackdropLayerParams
}
