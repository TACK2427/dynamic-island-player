//
//  MetalCanvasView.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import Metal
import UIKit

final class MetalCanvasView: UIView {
  override class var layerClass: AnyClass { CAMetalLayer.self }

  var metalLayer: CAMetalLayer {
    layer as! CAMetalLayer
  }

  init(device: MTLDevice?) {
    super.init(frame: .zero)
    isUserInteractionEnabled = false
    isAccessibilityElement = false
    isOpaque = true
    metalLayer.device = device
    metalLayer.pixelFormat = BackdropGPU.drawablePixelFormat
    metalLayer.colorspace = CGColorSpace(name: CGColorSpace.sRGB)
    metalLayer.framebufferOnly = true
    metalLayer.isOpaque = true
    metalLayer.maximumDrawableCount = 3
  }

  @available(*, unavailable)
  required init?(coder: NSCoder) {
    fatalError("init(coder:) has not been implemented")
  }
}
