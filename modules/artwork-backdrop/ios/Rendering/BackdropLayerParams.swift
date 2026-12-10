//
//  BackdropLayerParams.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import Metal

struct BackdropLayerParams {
  var uv: SIMD4<Float>
  var lod: SIMD4<Float>

  static let absent = BackdropLayerParams(uv: SIMD4(1, 1, 0, 0), lod: .zero)

  init(texture: MTLTexture, heroSize: SIMD2<Float>) {
    let textureAspect = Float(texture.width) / Float(max(texture.height, 1))
    let heroAspect = heroSize.x / max(heroSize.y, 1)
    var scale = SIMD2<Float>(1, 1)
    if textureAspect > heroAspect {
      scale.x = heroAspect / textureAspect
    } else {
      scale.y = textureAspect / heroAspect
    }
    let offset = SIMD2((1 - scale.x) * 0.5, (1 - scale.y) * 0.4)
    let texelsPerPixel = Float(texture.width) * scale.x / max(heroSize.x, 1)
    uv = SIMD4(scale.x, scale.y, offset.x, offset.y)
    lod = SIMD4(max(0, log2(texelsPerPixel)), Float(texture.mipmapLevelCount - 1), 1, texelsPerPixel)
  }

  init(uv: SIMD4<Float>, lod: SIMD4<Float>) {
    self.uv = uv
    self.lod = lod
  }
}
