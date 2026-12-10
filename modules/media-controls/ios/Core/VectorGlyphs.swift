//
//  VectorGlyphs.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore
import UIKit

enum VectorGlyphs {
  private static let bundle: Bundle? = {
    for host in [Bundle(for: VectorGlyphView.self), Bundle.main] {
      if let url = host.url(forResource: "MediaControlsGlyphs", withExtension: "bundle"),
        let bundle = Bundle(url: url)
      {
        return bundle
      }
    }
    return nil
  }()

  private static let cache = NSCache<NSString, UIImage>()

  static func image(named name: String, fitting size: CGSize, scale: CGFloat) -> UIImage? {
    let key = "\(name)@\(size.width)x\(size.height)@\(scale)" as NSString
    if let hit = cache.object(forKey: key) { return hit }

    guard let url = bundle?.url(forResource: name, withExtension: "pdf"),
      let page = CGPDFDocument(url as CFURL)?.page(at: 1)
    else { return nil }
    let box = page.getBoxRect(.cropBox)
    guard box.width > 0, box.height > 0 else { return nil }

    let fit = min(size.width / box.width, size.height / box.height)
    let points = CGSize(width: box.width * fit, height: box.height * fit)
    let width = max(1, Int((points.width * scale).rounded(.up)))
    let height = max(1, Int((points.height * scale).rounded(.up)))

    guard
      let context = CGContext(
        data: nil, width: width, height: height, bitsPerComponent: 8, bytesPerRow: 0,
        space: CGColorSpaceCreateDeviceRGB(),
        bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)
    else { return nil }
    context.interpolationQuality = .high
    context.scaleBy(x: CGFloat(width) / box.width, y: CGFloat(height) / box.height)
    context.translateBy(x: -box.minX, y: -box.minY)
    context.drawPDFPage(page)

    guard let data = context.data else { return nil }
    let bytes = data.bindMemory(to: UInt8.self, capacity: context.bytesPerRow * height)
    let row = context.bytesPerRow
    var peak: UInt8 = 0
    for y in 0..<height {
      for x in 0..<width {
        peak = max(peak, bytes[y * row + x * 4 + 3])
      }
    }
    guard peak > 0 else { return nil }
    let gain = 255 / Float(peak)
    for y in 0..<height {
      for x in 0..<width {
        let i = y * row + x * 4
        bytes[i] = 0
        bytes[i + 1] = 0
        bytes[i + 2] = 0
        bytes[i + 3] = UInt8(min(255, (Float(bytes[i + 3]) * gain).rounded()))
      }
    }

    guard let cgImage = context.makeImage() else { return nil }
    let image = UIImage(cgImage: cgImage, scale: scale, orientation: .up)
      .withRenderingMode(.alwaysTemplate)
    cache.setObject(image, forKey: key)
    return image
  }
}
