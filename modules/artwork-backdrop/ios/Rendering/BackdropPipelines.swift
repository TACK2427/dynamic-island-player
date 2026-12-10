//
//  BackdropPipelines.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import CoreVideo
import Foundation
import Metal

struct BackdropPipelines {
  let render: MTLRenderPipelineState
  let downsample: MTLRenderPipelineState
  let palette: MTLComputePipelineState?
}
