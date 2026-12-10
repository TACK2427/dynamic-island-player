//
//  PaletteExtractor.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import Foundation
import simd

enum PaletteExtractor {
  private static let clusterCount = 4
  private static let iterations = 8
  private static let maxChroma: Float = 0.2
  private static let lightnessRange: ClosedRange<Float> = 0.14...0.92
  private static let darkThreshold: Float = 0.58

  static func extract(samples: UnsafeBufferPointer<SIMD4<Float>>, width: Int, height: Int) -> BackdropPalette? {
    guard samples.count >= width * height, width > 0, height > 0 else { return nil }

    var points: [SIMD3<Float>] = []
    var weights: [Float] = []
    points.reserveCapacity(width * height)
    weights.reserveCapacity(width * height)
    for row in 0..<height {
      let rowWeight = 0.35 + 0.65 * Float(row) / Float(max(height - 1, 1))
      for column in 0..<width {
        let s = samples[row * width + column]
        points.append(oklab(fromLinear: SIMD3(s.x, s.y, s.z)))
        weights.append(rowWeight)
      }
    }

    let dominant = dominantCluster(points: points, weights: weights)
    return makePalette(background: dominant)
  }

  static let sampleRegion: ClosedRange<Float> = 0.55...0.995

  static func extract(
    bgra pixels: UnsafeRawPointer, width: Int, height: Int, bytesPerRow: Int, heroAspect: Float
  ) -> BackdropPalette? {
    let gridW = BackdropShaders.paletteWidth
    let gridH = BackdropShaders.paletteHeight
    let imageAspect = Float(width) / Float(max(height, 1))
    var x0: Float = 0, x1 = Float(width), y0: Float = 0, y1 = Float(height)
    if imageAspect > heroAspect {
      let visible = Float(height) * heroAspect
      x0 = (Float(width) - visible) * 0.5
      x1 = x0 + visible
    } else {
      let visible = Float(width) / heroAspect
      y0 = (Float(height) - visible) * 0.4
      y1 = y0 + visible
    }
    let bandTop = y0 + (y1 - y0) * sampleRegion.lowerBound
    let bandBottom = y0 + (y1 - y0) * sampleRegion.upperBound

    let toLinear = (0..<256).map { linear(fromSrgb: Float($0) / 255) }
    let bytes = pixels.assumingMemoryBound(to: UInt8.self)
    let sub = 4
    var samples = [SIMD4<Float>](repeating: .zero, count: gridW * gridH)
    for gy in 0..<gridH {
      for gx in 0..<gridW {
        var sum = SIMD3<Float>(repeating: 0)
        for sy in 0..<sub {
          let fy = bandTop + (bandBottom - bandTop) * (Float(gy) + (Float(sy) + 0.5) / Float(sub)) / Float(gridH)
          let row = min(max(Int(fy), 0), height - 1)
          for sx in 0..<sub {
            let fx = x0 + (x1 - x0) * (Float(gx) + (Float(sx) + 0.5) / Float(sub)) / Float(gridW)
            let column = min(max(Int(fx), 0), width - 1)
            let p = bytes + row * bytesPerRow + column * 4
            sum += SIMD3(toLinear[Int(p[2])], toLinear[Int(p[1])], toLinear[Int(p[0])])
          }
        }
        let mean = sum / Float(sub * sub)
        samples[gy * gridW + gx] = SIMD4(mean, 1)
      }
    }
    return samples.withUnsafeBufferPointer { extract(samples: $0, width: gridW, height: gridH) }
  }

  private static func dominantCluster(points: [SIMD3<Float>], weights: [Float]) -> SIMD3<Float> {
    let order = points.indices.sorted { points[$0].x < points[$1].x }
    var centers = (0..<clusterCount).map { k -> SIMD3<Float> in
      points[order[(order.count * (2 * k + 1)) / (2 * clusterCount)]]
    }
    var mass = [Float](repeating: 0, count: clusterCount)
    var assignment = [Int](repeating: 0, count: points.count)

    for _ in 0..<iterations {
      var sums = [SIMD3<Float>](repeating: .zero, count: clusterCount)
      mass = [Float](repeating: 0, count: clusterCount)
      for (i, point) in points.enumerated() {
        var best = 0
        var bestDistance = Float.greatestFiniteMagnitude
        for (k, center) in centers.enumerated() {
          let d = simd_distance_squared(point, center)
          if d < bestDistance {
            bestDistance = d
            best = k
          }
        }
        assignment[i] = best
        sums[best] += point * weights[i]
        mass[best] += weights[i]
      }
      for k in 0..<clusterCount where mass[k] > 0 {
        centers[k] = sums[k] / mass[k]
      }
    }

    let heaviest = mass.indices.max { mass[$0] < mass[$1] } ?? 0
    return centers[heaviest]
  }

  private static func makePalette(background lab: SIMD3<Float>) -> BackdropPalette {
    var L = min(max(lab.x, lightnessRange.lowerBound), lightnessRange.upperBound)
    if L > 0.5, L < darkThreshold { L = 0.5 }
    if L >= darkThreshold, L < 0.66 { L = 0.66 }

    let chroma = simd_length(SIMD2(lab.y, lab.z))
    let hue = chroma > 1e-5 ? SIMD2(lab.y, lab.z) / chroma : SIMD2<Float>(0, 0)
    let backgroundLab = SIMD3(L, hue.x * min(chroma, maxChroma), hue.y * min(chroma, maxChroma))
    let background = gamutMapped(backgroundLab)
    let isDark = L < darkThreshold

    let textChroma = isDark ? min(chroma * 0.12, 0.012) : min(chroma * 0.45, 0.035)
    let primaryLab = SIMD3(isDark ? 0.985 : 0.17, hue.x * textChroma, hue.y * textChroma)

    func level(_ amount: Float) -> String {
      hex(gamutMapped(simd_mix(primaryLab, backgroundLab, SIMD3(repeating: amount))))
    }

    return BackdropPalette(
      background: background,
      isDark: isDark,
      payload: [
        "background": hex(background),
        "primaryText": level(0),
        "secondaryText": level(0.36),
        "tertiaryText": level(0.58),
        "quaternaryText": level(0.74),
        "isDark": isDark,
      ])
  }

  private static func gamutMapped(_ lab: SIMD3<Float>) -> SIMD3<Float> {
    var current = lab
    for _ in 0..<24 {
      let rgb = linear(fromOklab: current)
      if rgb.min() >= -1e-4, rgb.max() <= 1 + 1e-4 { return simd_clamp(rgb, .zero, .one) }
      current.y *= 0.9
      current.z *= 0.9
    }
    return simd_clamp(linear(fromOklab: current), .zero, .one)
  }

  static func oklab(fromLinear c: SIMD3<Float>) -> SIMD3<Float> {
    let l = cbrt(0.4122214708 * c.x + 0.5363325363 * c.y + 0.0514459929 * c.z)
    let m = cbrt(0.2119034982 * c.x + 0.6806995451 * c.y + 0.1073969566 * c.z)
    let s = cbrt(0.0883024619 * c.x + 0.2817188376 * c.y + 0.6299787005 * c.z)
    return SIMD3(
      0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s)
  }

  static func linear(fromOklab c: SIMD3<Float>) -> SIMD3<Float> {
    let l = pow3(c.x + 0.3963377774 * c.y + 0.2158037573 * c.z)
    let m = pow3(c.x - 0.1055613458 * c.y - 0.0638541728 * c.z)
    let s = pow3(c.x - 0.0894841775 * c.y - 1.2914855480 * c.z)
    return SIMD3(
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)
  }

  static func linear(fromSrgb c: Float) -> Float {
    c <= 0.04045 ? c / 12.92 : pow((c + 0.055) / 1.055, 2.4)
  }

  static func srgb(fromLinear c: Float) -> Float {
    let v = min(max(c, 0), 1)
    return v <= 0.0031308 ? v * 12.92 : 1.055 * pow(v, 1 / 2.4) - 0.055
  }

  static func hex(_ linearColor: SIMD3<Float>) -> String {
    let r = Int((srgb(fromLinear: linearColor.x) * 255).rounded())
    let g = Int((srgb(fromLinear: linearColor.y) * 255).rounded())
    let b = Int((srgb(fromLinear: linearColor.z) * 255).rounded())
    return String(format: "#%02X%02X%02X", r, g, b)
  }

  private static func pow3(_ x: Float) -> Float { x * x * x }
}
