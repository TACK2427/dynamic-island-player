//
//  BackdropShaders.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import Foundation
import Metal

enum BackdropShaders {
  static let bundleName = "ArtworkBackdropShaders"

  static let paletteWidth = 24
  static let paletteHeight = 12

  enum LoadError: Error {
    case bundleNotFound
  }

  static func makeLibrary(device: MTLDevice) throws -> MTLLibrary {
    guard let bundle = shaderBundle() else { throw LoadError.bundleNotFound }
    return try device.makeDefaultLibrary(bundle: bundle)
  }

  private static func shaderBundle() -> Bundle? {
    let candidates = [Bundle(for: BackdropGPU.self), Bundle.main]
    for candidate in candidates {
      if let url = candidate.url(forResource: bundleName, withExtension: "bundle"),
         let bundle = Bundle(url: url) {
        return bundle
      }
    }
    return nil
  }
}
