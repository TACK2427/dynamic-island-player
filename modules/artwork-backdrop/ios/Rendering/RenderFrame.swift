//
//  RenderFrame.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore
import Metal
import QuartzCore
import UIKit

struct RenderFrame {
  let pipelines: BackdropPipelines
  let canvas: CAMetalLayer
  let video: VideoFrameSource?
  let hostTime: CFTimeInterval
  let videoShown: Bool
  let force: Bool
  let base: LayerContent?
  let incoming: LayerContent?
  let mix: Float
  let background: SIMD3<Float>
  let fadeStart: Float
  let blurRadius: Float
  let topScrim: Float
  let saturation: Float
  let colorStart: Float
  let blurCurve: Float
  let scale: Float
  let palette: LayerContent?
  let paletteBuffer: MTLBuffer?
}
