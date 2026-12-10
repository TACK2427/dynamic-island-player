//
//  BlurPyramid.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import CoreVideo
import Foundation
import Metal

final class BlurPyramid {
  let texture: MTLTexture
  private let sources: [MTLTexture]

  init?(texture: MTLTexture) {
    var sources: [MTLTexture] = []
    for level in 0..<max(texture.mipmapLevelCount - 1, 0) {
      guard let view = texture.makeTextureView(
        pixelFormat: texture.pixelFormat, textureType: .type2D, levels: level..<(level + 1), slices: 0..<1)
      else { return nil }
      sources.append(view)
    }
    self.texture = texture
    self.sources = sources
  }

  func encode(into commands: MTLCommandBuffer, pipeline: MTLRenderPipelineState) {
    for (index, source) in sources.enumerated() {
      let level = index + 1
      let pass = MTLRenderPassDescriptor()
      pass.colorAttachments[0].texture = texture
      pass.colorAttachments[0].level = level
      pass.colorAttachments[0].loadAction = .dontCare
      pass.colorAttachments[0].storeAction = .store
      guard let encoder = commands.makeRenderCommandEncoder(descriptor: pass) else { return }
      var params = SIMD4<Float>(
        1 / Float(max(texture.width >> level, 1)), 1 / Float(max(texture.height >> level, 1)),
        1 / Float(source.width), 1 / Float(source.height))
      encoder.setRenderPipelineState(pipeline)
      encoder.setFragmentTexture(source, index: 0)
      encoder.setFragmentBytes(&params, length: MemoryLayout<SIMD4<Float>>.stride, index: 0)
      encoder.drawPrimitives(type: .triangle, vertexStart: 0, vertexCount: 3)
      encoder.endEncoding()
    }
  }
}
