//
//  LoadedArtwork.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import CoreGraphics
import Foundation
import ImageIO
import Metal

final class LoadedArtwork {
  let texture: MTLTexture
  let palette: BackdropPalette?

  init(texture: MTLTexture, palette: BackdropPalette?) {
    self.texture = texture
    self.palette = palette
  }
}
