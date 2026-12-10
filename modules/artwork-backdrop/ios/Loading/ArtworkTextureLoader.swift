//
//  ArtworkTextureLoader.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import CoreGraphics
import Foundation
import ImageIO
import Metal

enum ArtworkTextureLoader {
  typealias Completion = (LoadedArtwork?) -> Void
  private static let maxPixelSize = 2400
  private static let cache: NSCache<NSString, LoadedArtwork> = {
    let cache = NSCache<NSString, LoadedArtwork>()
    cache.countLimit = 12
    return cache
  }()
  
  private static let lock = NSLock()
  private static var inflight: [String: [Completion]] = [:]
  private static let decodeQueue = DispatchQueue(label: "ArtworkBackdrop.decode", qos: .userInitiated, attributes: .concurrent)

  static func cached(_ url: URL) -> LoadedArtwork? {
    cache.object(forKey: url.absoluteString as NSString)
  }

  static func load(_ url: URL, heroAspect: CGFloat, completion: @escaping Completion) {
    let key = url.absoluteString
    if let hit = cache.object(forKey: key as NSString) {
      completion(hit)
      return
    }

    lock.lock()
    if inflight[key] != nil {
      inflight[key]?.append(completion)
      lock.unlock()
      return
    }
    inflight[key] = [completion]
    lock.unlock()

    let finish: (LoadedArtwork?) -> Void = { artwork in
      if let artwork { cache.setObject(artwork, forKey: key as NSString) }
      DispatchQueue.main.async {
        lock.lock()
        let waiting = inflight.removeValue(forKey: key) ?? []
        lock.unlock()
        waiting.forEach { $0(artwork) }
      }
    }
    let aspect = Float(max(heroAspect, 0.1))

    if url.isFileURL {
      decodeQueue.async { finish((try? Data(contentsOf: url)).flatMap { decode($0, heroAspect: aspect) }) }
      return
    }

    URLSession.shared.dataTask(with: url) { data, response, _ in
      let ok = (response as? HTTPURLResponse).map { (200..<300).contains($0.statusCode) } ?? true
      guard ok, let data else {
        finish(nil)
        return
      }
      decodeQueue.async { finish(decode(data, heroAspect: aspect)) }
    }.resume()
  }

  private static func decode(_ data: Data, heroAspect: Float) -> LoadedArtwork? {
    guard
      let gpu = BackdropGPU.shared,
      let source = CGImageSourceCreateWithData(data as CFData, [kCGImageSourceShouldCache: false] as CFDictionary),
      let decoded = CGImageSourceCreateThumbnailAtIndex(source, 0, [
        kCGImageSourceCreateThumbnailFromImageAlways: true,
        kCGImageSourceCreateThumbnailWithTransform: true,
        kCGImageSourceShouldCacheImmediately: true,
        kCGImageSourceThumbnailMaxPixelSize: maxPixelSize,
      ] as CFDictionary)
    else { return nil }

    let width = decoded.width
    let height = decoded.height
    let bytesPerRow = width * 4
    guard
      width > 0, height > 0,
      let staging = gpu.device.makeBuffer(length: bytesPerRow * height, options: .storageModeShared),
      let space = CGColorSpace(name: CGColorSpace.sRGB),
      let context = CGContext(
        data: staging.contents(), width: width, height: height, bitsPerComponent: 8, bytesPerRow: bytesPerRow,
        space: space, bitmapInfo: CGImageAlphaInfo.noneSkipFirst.rawValue | CGBitmapInfo.byteOrder32Little.rawValue),
      let texture = gpu.makeArtworkTexture(width: width, height: height),
      let pyramid = BlurPyramid(texture: texture)
    else { return nil }

    context.interpolationQuality = .high
    context.draw(decoded, in: CGRect(x: 0, y: 0, width: width, height: height))

    let palette = PaletteExtractor.extract(
      bgra: UnsafeRawPointer(staging.contents()), width: width, height: height, bytesPerRow: bytesPerRow,
      heroAspect: heroAspect)

    guard
      let pipelines = gpu.pipelines(),
      let commands = gpu.queue.makeCommandBuffer(),
      let blit = commands.makeBlitCommandEncoder()
    else { return nil }
    blit.copy(
      from: staging, sourceOffset: 0, sourceBytesPerRow: bytesPerRow, sourceBytesPerImage: bytesPerRow * height,
      sourceSize: MTLSize(width: width, height: height, depth: 1),
      to: texture, destinationSlice: 0, destinationLevel: 0, destinationOrigin: MTLOrigin(x: 0, y: 0, z: 0))
    blit.endEncoding()
    pyramid.encode(into: commands, pipeline: pipelines.downsample)
    commands.commit()
    commands.waitUntilCompleted()
    return commands.status == .completed ? LoadedArtwork(texture: texture, palette: palette) : nil
  }
}
