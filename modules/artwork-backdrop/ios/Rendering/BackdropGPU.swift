//
//  BackdropGPU.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import CoreVideo
import Foundation
import Metal

final class BackdropGPU {
  static let shared: BackdropGPU? = BackdropGPU()
  static let drawablePixelFormat = MTLPixelFormat.bgra8Unorm
  static let texturePixelFormat = MTLPixelFormat.bgra8Unorm

  let device: MTLDevice
  let queue: MTLCommandQueue
  let videoTextureCache: CVMetalTextureCache
  let placeholder: MTLTexture

  private(set) var isReady = false
  private var isCompiling = false
  private var waiters: [() -> Void] = []

  private let compileLock = NSLock()
  private var compiled: BackdropPipelines?
  private var compileFailed = false

  private init?() {
    guard
      let device = MTLCreateSystemDefaultDevice(),
      let queue = device.makeCommandQueue()
    else { return nil }

    var cache: CVMetalTextureCache?
    guard CVMetalTextureCacheCreate(kCFAllocatorDefault, nil, device, nil, &cache) == kCVReturnSuccess,
          let cache
    else { return nil }

    let descriptor = MTLTextureDescriptor.texture2DDescriptor(
      pixelFormat: Self.texturePixelFormat, width: 1, height: 1, mipmapped: false)
    descriptor.usage = .shaderRead
    descriptor.storageMode = .shared
    guard let placeholder = device.makeTexture(descriptor: descriptor) else { return nil }
    var black: UInt32 = 0xFF00_0000
    placeholder.replace(region: MTLRegionMake2D(0, 0, 1, 1), mipmapLevel: 0, withBytes: &black, bytesPerRow: 4)

    self.device = device
    self.queue = queue
    self.queue.label = "ArtworkBackdrop"
    self.videoTextureCache = cache
    self.placeholder = placeholder
  }

  func whenReady(_ block: @escaping () -> Void) {
    if isReady {
      block()
      return
    }
    waiters.append(block)
    compileIfNeeded()
  }

  func compileIfNeeded() {
    guard !isReady, !isCompiling else { return }
    isCompiling = true
    DispatchQueue.global(qos: .userInitiated).async { [weak self] in
      let ok = self?.pipelines() != nil
      DispatchQueue.main.async {
        guard let self else { return }
        self.isCompiling = false
        self.isReady = ok
        let waiters = self.waiters
        self.waiters.removeAll()
        if ok { waiters.forEach { $0() } }
      }
    }
  }

  func pipelines() -> BackdropPipelines? {
    compileLock.lock()
    defer { compileLock.unlock() }
    if let compiled { return compiled }
    if compileFailed { return nil }

    do {
      let library = try BackdropShaders.makeLibrary(device: device)
      let vertex = library.makeFunction(name: "backdropVertex")

      let render = MTLRenderPipelineDescriptor()
      render.label = "ArtworkBackdrop.render"
      render.vertexFunction = vertex
      render.fragmentFunction = library.makeFunction(name: "backdropFragment")
      render.colorAttachments[0].pixelFormat = Self.drawablePixelFormat

      let downsample = MTLRenderPipelineDescriptor()
      downsample.label = "ArtworkBackdrop.pyramid"
      downsample.vertexFunction = vertex
      downsample.fragmentFunction = library.makeFunction(name: "pyramidDownsample")
      downsample.colorAttachments[0].pixelFormat = Self.texturePixelFormat

      compiled = BackdropPipelines(
        render: try device.makeRenderPipelineState(descriptor: render),
        downsample: try device.makeRenderPipelineState(descriptor: downsample),
        palette: try library.makeFunction(name: "paletteSample").map { try device.makeComputePipelineState(function: $0) })
    } catch {
      compileFailed = true
      NSLog("[ArtworkBackdrop] Shader library load failed: \(error)")
    }
    return compiled
  }

  func makeArtworkTexture(width: Int, height: Int) -> MTLTexture? {
    let descriptor = MTLTextureDescriptor.texture2DDescriptor(
      pixelFormat: Self.texturePixelFormat, width: width, height: height, mipmapped: true)
    descriptor.usage = [.shaderRead, .renderTarget]
    descriptor.storageMode = .private
    return device.makeTexture(descriptor: descriptor)
  }

  func encodeBackdrop(
    into target: MTLTexture, commands: MTLCommandBuffer, pipelines: BackdropPipelines,
    uniforms: inout BackdropUniforms, layerA: MTLTexture?, layerB: MTLTexture?
  ) -> Bool {
    let pass = MTLRenderPassDescriptor()
    pass.colorAttachments[0].texture = target
    pass.colorAttachments[0].loadAction = .dontCare
    pass.colorAttachments[0].storeAction = .store
    guard let encoder = commands.makeRenderCommandEncoder(descriptor: pass) else { return false }
    encoder.setRenderPipelineState(pipelines.render)
    encoder.setFragmentBytes(&uniforms, length: MemoryLayout<BackdropUniforms>.stride, index: 0)
    encoder.setFragmentTexture(layerA ?? placeholder, index: 0)
    encoder.setFragmentTexture(layerB ?? placeholder, index: 1)
    encoder.drawPrimitives(type: .triangle, vertexStart: 0, vertexCount: 3)
    encoder.endEncoding()
    return true
  }
}
