//
//  VideoFrameSource.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import AVFoundation
import CoreVideo
import Metal

final class VideoFrameSource {
  var onFailure: (() -> Void)?
  var texture: MTLTexture? { pyramid?.texture }

  private var pyramid: BlurPyramid?
  private let player: AVPlayer
  private let item: AVPlayerItem
  private let output: AVPlayerItemVideoOutput
  private var statusObservation: NSKeyValueObservation?
  private var endObserver: NSObjectProtocol?
  private var wantsPlayback = false
  private var failed = false

  init(url: URL) {
    output = AVPlayerItemVideoOutput(pixelBufferAttributes: [
      kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
      kCVPixelBufferMetalCompatibilityKey as String: true,
    ])
    output.suppressesPlayerRendering = true

    item = AVPlayerItem(url: url)
    item.preferredForwardBufferDuration = 4
    item.add(output)

    player = AVPlayer(playerItem: item)
    player.isMuted = true
    player.actionAtItemEnd = .none
    player.allowsExternalPlayback = false
    player.preventsDisplaySleepDuringVideoPlayback = false
    player.audiovisualBackgroundPlaybackPolicy = .pauses

    statusObservation = item.observe(\.status, options: [.new]) { [weak self] item, _ in
      guard item.status == .failed else { return }
      DispatchQueue.main.async { self?.fail() }
    }
    endObserver = NotificationCenter.default.addObserver(
      forName: .AVPlayerItemDidPlayToEndTime, object: item, queue: .main
    ) { [weak self] _ in
      guard let self else { return }
      self.player.seek(to: .zero, toleranceBefore: .zero, toleranceAfter: .zero) { [weak self] _ in
        guard let self, self.wantsPlayback else { return }
        self.player.play()
      }
    }
  }

  deinit {
    statusObservation?.invalidate()
    if let endObserver { NotificationCenter.default.removeObserver(endObserver) }
    player.pause()
  }

  var isPlaying: Bool { wantsPlayback && !failed }

  func setPlaying(_ playing: Bool) {
    guard playing != wantsPlayback, !failed else { return }
    wantsPlayback = playing
    if playing {
      player.play()
    } else {
      player.pause()
    }
  }

  func encodeFrame(dueAt hostTime: CFTimeInterval, gpu: BackdropGPU, commands: MTLCommandBuffer) -> Bool {
    guard !failed else { return false }
    let itemTime = output.itemTime(forHostTime: hostTime)
    guard
      output.hasNewPixelBuffer(forItemTime: itemTime),
      let buffer = output.copyPixelBuffer(forItemTime: itemTime, itemTimeForDisplay: nil)
    else { return false }

    let width = CVPixelBufferGetWidth(buffer)
    let height = CVPixelBufferGetHeight(buffer)
    var wrapped: CVMetalTexture?
    guard
      let pipelines = gpu.pipelines(),
      CVMetalTextureCacheCreateTextureFromImage(
        kCFAllocatorDefault, gpu.videoTextureCache, buffer, nil,
        BackdropGPU.texturePixelFormat, width, height, 0, &wrapped) == kCVReturnSuccess,
      let wrapped,
      let source = CVMetalTextureGetTexture(wrapped)
    else { return false }

    if pyramid?.texture.width != width || pyramid?.texture.height != height {
      pyramid = gpu.makeArtworkTexture(width: width, height: height).flatMap(BlurPyramid.init)
    }
    guard let pyramid, let blit = commands.makeBlitCommandEncoder() else { return false }
    let destination = pyramid.texture

    blit.copy(
      from: source, sourceSlice: 0, sourceLevel: 0,
      sourceOrigin: MTLOrigin(x: 0, y: 0, z: 0), sourceSize: MTLSize(width: width, height: height, depth: 1),
      to: destination, destinationSlice: 0, destinationLevel: 0,
      destinationOrigin: MTLOrigin(x: 0, y: 0, z: 0))
    blit.endEncoding()
    pyramid.encode(into: commands, pipeline: pipelines.downsample)

    commands.addCompletedHandler { _ in withExtendedLifetime((wrapped, buffer)) {} }
    return true
  }

  private func fail() {
    guard !failed else { return }
    failed = true
    player.pause()
    onFailure?()
  }
}
