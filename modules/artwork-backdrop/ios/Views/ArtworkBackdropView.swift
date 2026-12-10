//
//  ArtworkBackdropView.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore
import Metal
import QuartzCore
import UIKit

final class ArtworkBackdropView: ExpoView {
  let onPaletteChange = EventDispatcher()

  var imageUrl: URL?
  var videoUrl: URL?
  var fadeStart: CGFloat = 0.5
  var blurRadius: CGFloat = 48
  var blurCurve: CGFloat = 2
  var saturation: CGFloat = 1.35
  var colorStart: CGFloat = 0.2
  var topScrim: CGFloat = 0.18
  var fallbackColor: UIColor?
  var paused = false

  private static let revealDuration: CFTimeInterval = 0.3
  private static let crossfadeDuration: CFTimeInterval = 0.35
  private static let tailHeight: CGFloat = 40_000

  private let gpu = BackdropGPU.shared
  private let tail = UIView()
  private let canvas: MetalCanvasView
  private let renderQueue = DispatchQueue(label: "ArtworkBackdrop.render", qos: .userInteractive)

  private var loadedImageUrl: URL?
  private var still: MTLTexture?
  private var loadedVideoUrl: URL?
  private var video: VideoFrameSource?

  private var base: LayerContent?
  private var incoming: LayerContent?
  private var fadeStartTime: CFTimeInterval = 0
  private var fadeDuration: CFTimeInterval = 0

  private var palette: BackdropPalette?
  private var stillPalette: BackdropPalette?
  private var colorFrom = SIMD3<Float>(repeating: 0.06)
  private var colorTo = SIMD3<Float>(repeating: 0.06)
  private var colorRevealStart: CFTimeInterval = 0
  private var colorDuration: CFTimeInterval = 0
  private var paletteRequest: LayerContent?
  private lazy var paletteBuffer = gpu?.device.makeBuffer(
    length: BackdropShaders.paletteWidth * BackdropShaders.paletteHeight * MemoryLayout<SIMD4<Float>>.stride,
    options: .storageModeShared)

  private var displayLink: CADisplayLink?
  private var needsRender = false
  private var renderInFlight = false
  private var wasHidden = false

  private weak var scrollView: UIScrollView?
  private var offsetObservation: NSKeyValueObservation?
  private var pull: CGFloat = 0
  private var isOnScreen = true
  private var observers: [NSObjectProtocol] = []

  required init(appContext: AppContext? = nil) {
    canvas = MetalCanvasView(device: BackdropGPU.shared?.device)
    super.init(appContext: appContext)
    clipsToBounds = false
    isUserInteractionEnabled = false
    tail.isUserInteractionEnabled = false
    addSubview(tail)
    addSubview(canvas)
    canvas.layer.anchorPoint = CGPoint(x: 0.5, y: 0)

    let center = NotificationCenter.default
    observers = [
      center.addObserver(forName: UIApplication.didEnterBackgroundNotification, object: nil, queue: .main) {
        [weak self] _ in self?.updatePlayback()
      },
      center.addObserver(forName: UIApplication.willEnterForegroundNotification, object: nil, queue: .main) {
        [weak self] _ in self?.updatePlayback()
      },
      center.addObserver(
        forName: UIAccessibility.reduceMotionStatusDidChangeNotification, object: nil, queue: .main
      ) { [weak self] _ in self?.syncVideo() },
    ]

    gpu?.whenReady { [weak self] in self?.setNeedsRender() }
  }

  deinit {
    observers.forEach { NotificationCenter.default.removeObserver($0) }
    offsetObservation?.invalidate()
    displayLink?.invalidate()
  }

  override func layoutSubviews() {
    super.layoutSubviews()
    layoutLayers()
    syncImage()
  }

  override func didMoveToWindow() {
    super.didMoveToWindow()
    if window == nil {
      detachScrollView()
    } else {
      canvas.metalLayer.contentsScale = window?.screen.scale ?? traitCollection.displayScale
      attachScrollView()
      layoutLayers()
    }
    updatePlayback()
  }

  func applyProps() {
    syncFallback()
    syncImage()
    syncVideo()
    updatePlayback()
    setNeedsRender()
  }

  private func syncImage() {
    guard imageUrl != loadedImageUrl else { return }
    guard let url = imageUrl else {
      loadedImageUrl = nil
      still = nil
      if !isShowingVideo { show(nil, fade: 0) }
      return
    }
    guard bounds.width > 0, bounds.height > 0 else { return }
    loadedImageUrl = url

    var completedSynchronously = true
    ArtworkTextureLoader.load(url, heroAspect: bounds.width / bounds.height) { [weak self] artwork in
      guard let self, let artwork, self.loadedImageUrl == url else { return }
      self.still = artwork.texture
      self.stillPalette = artwork.palette
      let instant = completedSynchronously
      let isFirst = self.base == nil && self.incoming == nil
      guard !self.isShowingVideo else { return }
      if let palette = artwork.palette {
        self.apply(palette, duration: isFirst ? (instant ? 0 : Self.revealDuration) : Self.crossfadeDuration, replacing: true)
      }
      let fade: CFTimeInterval = isFirst ? (instant ? 0 : Self.revealDuration) : Self.crossfadeDuration
      self.show(.still(artwork.texture), fade: fade)
    }
    completedSynchronously = false
  }

  func syncVideo() {
    let wanted = UIAccessibility.isReduceMotionEnabled ? nil : videoUrl
    guard wanted != loadedVideoUrl else { return }
    loadedVideoUrl = wanted
    let wasShowing = isShowingVideo
    video = nil

    if let wanted {
      let local = VideoCache.cached(wanted)
      if local == nil { VideoCache.fetch(wanted) }
      let source = VideoFrameSource(url: local ?? wanted)
      source.onFailure = { [weak self, weak source] in
        guard let self, let source, self.video === source else { return }
        self.video = nil
        if self.isShowingVideo { self.showStill() }
        self.updatePlayback()
      }
      video = source
    }
    if wasShowing { showStill() }
    updatePlayback()
  }

  private func showStill() {
    show(still.map(LayerContent.still), fade: Self.crossfadeDuration)
    if let stillPalette { apply(stillPalette, duration: Self.crossfadeDuration, replacing: true) }
  }

  private var isShowingVideo: Bool {
    if case .video = incoming ?? base { return true }
    return false
  }

  private func show(_ content: LayerContent?, fade: CFTimeInterval) {
    if incoming != nil { base = incoming }
    incoming = nil
    guard let content else {
      base = nil
      setNeedsRender()
      return
    }
    if fade > 0 {
      incoming = content
      fadeStartTime = CACurrentMediaTime()
      fadeDuration = fade
    } else {
      base = content
    }
    if case .video = content { paletteRequest = content }
    setNeedsRender()
  }

  private func syncFallback() {
    guard palette == nil else { return }
    let fallback = fallbackColor ?? UIColor(white: 0.08, alpha: 1)
    canvas.backgroundColor = fallback
    tail.backgroundColor = fallback
    let color = linear(fallback)
    colorFrom = color
    colorTo = color
    colorDuration = 0
  }

  private func apply(_ next: BackdropPalette, duration: CFTimeInterval, replacing: Bool) {
    guard palette == nil || replacing else { return }
    if let palette, palette.background == next.background { return }
    palette = next
    let now = CACurrentMediaTime()
    colorFrom = currentColor(at: now)
    colorTo = next.background
    colorRevealStart = now
    colorDuration = duration

    let color = uiColor(next.background)
    if duration > 0 {
      UIView.animate(withDuration: duration, delay: 0, options: [.curveEaseInOut, .allowUserInteraction, .beginFromCurrentState]) {
        self.tail.backgroundColor = color
      }
    } else {
      tail.backgroundColor = color
    }
    canvas.backgroundColor = color
    onPaletteChange(next.payload)
    setNeedsRender()
  }

  private var isColorAnimating: Bool {
    CACurrentMediaTime() - colorRevealStart < colorDuration
  }

  private func currentColor(at time: CFTimeInterval) -> SIMD3<Float> {
    guard colorDuration > 0 else { return colorTo }
    let t = Float(min(max((time - colorRevealStart) / colorDuration, 0), 1))
    return colorFrom + (colorTo - colorFrom) * (t * t * (3 - 2 * t))
  }

  private func linear(_ color: UIColor) -> SIMD3<Float> {
    var r: CGFloat = 0, g: CGFloat = 0, b: CGFloat = 0, a: CGFloat = 0
    color.getRed(&r, green: &g, blue: &b, alpha: &a)
    return SIMD3(
      PaletteExtractor.linear(fromSrgb: Float(r)),
      PaletteExtractor.linear(fromSrgb: Float(g)),
      PaletteExtractor.linear(fromSrgb: Float(b)))
  }

  private func uiColor(_ linear: SIMD3<Float>) -> UIColor {
    UIColor(
      red: CGFloat(PaletteExtractor.srgb(fromLinear: linear.x)),
      green: CGFloat(PaletteExtractor.srgb(fromLinear: linear.y)),
      blue: CGFloat(PaletteExtractor.srgb(fromLinear: linear.z)),
      alpha: 1)
  }

  private func layoutLayers() {
    let size = bounds.size
    guard size.width > 0, size.height > 0 else { return }
    canvas.bounds = CGRect(origin: .zero, size: size)
    canvas.center = CGPoint(x: size.width / 2, y: 0)
    applyPull()
    tail.frame = CGRect(x: 0, y: size.height - 1, width: size.width, height: Self.tailHeight)

    let scale = canvas.metalLayer.contentsScale
    let drawable = CGSize(width: (size.width * scale).rounded(), height: (size.height * scale).rounded())
    if canvas.metalLayer.drawableSize != drawable {
      canvas.metalLayer.drawableSize = drawable
      setNeedsRender()
    }
  }

  private func applyPull() {
    let height = bounds.height
    guard pull > 0, height > 0 else {
      if canvas.transform != .identity { canvas.transform = .identity }
      return
    }
    let s = (height + pull) / height
    canvas.transform = CGAffineTransform(translationX: 0, y: -pull).scaledBy(x: s, y: s)
  }

  private func attachScrollView() {
    var ancestor = superview
    while let view = ancestor, !(view is UIScrollView) { ancestor = view.superview }
    guard let found = ancestor as? UIScrollView, found !== scrollView else { return }
    detachScrollView()
    scrollView = found
    offsetObservation = found.observe(\.contentOffset, options: [.new]) { [weak self] _, _ in
      self?.scrollDidChange()
    }
    scrollDidChange()
  }

  private func detachScrollView() {
    offsetObservation?.invalidate()
    offsetObservation = nil
    scrollView = nil
  }

  private func scrollDidChange() {
    guard let scrollView else { return }
    let originY = convert(CGPoint.zero, to: scrollView).y
    let offset = scrollView.contentOffset.y
    let nextPull = max(0, originY - (offset + scrollView.adjustedContentInset.top))
    if nextPull != pull {
      pull = nextPull
      applyPull()
    }
    let nextOnScreen = originY + bounds.height > offset && originY < offset + scrollView.bounds.height
    if nextOnScreen != isOnScreen {
      isOnScreen = nextOnScreen
      updatePlayback()
      if nextOnScreen { setNeedsRender() }
    }
  }

  private var isEffectivelyHidden: Bool {
    var view: UIView? = self
    var alpha: CGFloat = 1
    while let current = view {
      if current.isHidden { return true }
      alpha *= CGFloat(current.layer.opacity)
      if alpha < 0.004 { return true }
      view = current.superview
    }
    return false
  }

  func updatePlayback() {
    let active = UIApplication.shared.applicationState != .background
    video?.setPlaying(!paused && window != nil && isOnScreen && active)
    updateDisplayLink()
  }

  func setNeedsRender() {
    needsRender = true
    updateDisplayLink()
  }

  private func updateDisplayLink() {
    let wantsFrames = needsRender || incoming != nil || isColorAnimating || (video?.isPlaying ?? false)
    let shouldRun = wantsFrames && window != nil && isOnScreen && gpu?.isReady == true
    if shouldRun, displayLink == nil {
      let link = CADisplayLink(target: DisplayLinkTarget(owner: self), selector: #selector(DisplayLinkTarget.tick(_:)))
      link.preferredFrameRateRange = CAFrameRateRange(minimum: 30, maximum: 60, preferred: 60)
      link.add(to: .main, forMode: .common)
      displayLink = link
    } else if !shouldRun, let link = displayLink {
      link.invalidate()
      displayLink = nil
    }
  }

  func tick(_ link: CADisplayLink) {
    defer { updateDisplayLink() }
    guard
      !renderInFlight,
      let gpu, gpu.isReady, let pipelines = gpu.pipelines(),
      canvas.metalLayer.drawableSize.width > 0, canvas.metalLayer.drawableSize.height > 0
    else { return }

    let hidden = isEffectivelyHidden
    if hidden, isShowingVideo, incoming == nil, paletteRequest == nil, !isColorAnimating {
      wasHidden = true
      return
    }
    if wasHidden, !hidden {
      wasHidden = false
      needsRender = true
    }

    let now = CACurrentMediaTime()
    if incoming != nil, now - fadeStartTime >= fadeDuration {
      base = incoming
      incoming = nil
      needsRender = true
    }
    let t = incoming == nil ? 1 : Float(min(max((now - fadeStartTime) / max(fadeDuration, 0.001), 0), 1))
    let colorAnimating = isColorAnimating

    let frame = RenderFrame(
      pipelines: pipelines,
      canvas: canvas.metalLayer,
      video: video,
      hostTime: link.targetTimestamp,
      videoShown: isShowingVideo,
      force: needsRender || incoming != nil || colorAnimating,
      base: base,
      incoming: incoming,
      mix: t * t * (3 - 2 * t),
      background: currentColor(at: now),
      fadeStart: Float(min(max(fadeStart, 0), 0.95)),
      blurRadius: Float(blurRadius),
      topScrim: Float(min(max(topScrim, 0), 1)),
      saturation: Float(min(max(saturation, 0), 3)),
      colorStart: Float(min(max(colorStart, 0), 0.95)),
      blurCurve: Float(min(max(blurCurve, 0.5), 4)),
      scale: Float(canvas.metalLayer.contentsScale),
      palette: paletteRequest,
      paletteBuffer: paletteBuffer)
    needsRender = colorAnimating
    paletteRequest = nil
    renderInFlight = true

    renderQueue.async { [weak self] in
      let newVideoFrame = Self.render(frame, gpu: gpu) { palette in
        DispatchQueue.main.async {
          guard let self, self.isShowingVideo, self.video === frame.video else { return }
          self.apply(palette, duration: Self.crossfadeDuration, replacing: true)
        }
      }
      DispatchQueue.main.async {
        guard let self else { return }
        self.renderInFlight = false
        if newVideoFrame, !self.isShowingVideo, self.video === frame.video {
          let fade = self.isEffectivelyHidden
            ? 0
            : (self.base == nil ? Self.revealDuration : Self.crossfadeDuration)
          self.show(.video, fade: fade)
        }
      }
    }
  }

  private static func render(
    _ frame: RenderFrame, gpu: BackdropGPU, onPalette: @escaping (BackdropPalette) -> Void
  ) -> Bool {
    guard let commands = gpu.queue.makeCommandBuffer() else { return false }

    let newVideoFrame = frame.video?.encodeFrame(dueAt: frame.hostTime, gpu: gpu, commands: commands) ?? false
    let shouldRender = frame.force || (newVideoFrame && frame.videoShown)

    func texture(_ content: LayerContent?) -> MTLTexture? {
      switch content {
      case .still(let texture): return texture
      case .video: return frame.video?.texture
      case nil: return nil
      }
    }

    let paletteEncoded = encodePalette(frame, texture: texture(frame.palette), commands: commands, onPalette: onPalette)

    if shouldRender, let drawable = frame.canvas.nextDrawable() {
      let width = Float(drawable.texture.width)
      let height = Float(drawable.texture.height)
      let heroSize = SIMD2(width, height)
      let textureA = texture(frame.base)
      let textureB = texture(frame.incoming)

      let background = frame.background
      var uniforms = BackdropUniforms(
        background: SIMD4(
          PaletteExtractor.srgb(fromLinear: background.x), PaletteExtractor.srgb(fromLinear: background.y),
          PaletteExtractor.srgb(fromLinear: background.z), 1),
        geometry: SIMD4(width, height, frame.scale, 0),
        look: SIMD4(frame.fadeStart, frame.blurRadius * frame.scale, frame.topScrim, frame.saturation),
        extra: SIMD4(textureB == nil ? 0 : frame.mix, frame.colorStart, frame.blurCurve, 0),
        a: textureA.map { BackdropLayerParams(texture: $0, heroSize: heroSize) } ?? .absent,
        b: textureB.map { BackdropLayerParams(texture: $0, heroSize: heroSize) } ?? .absent)

      if gpu.encodeBackdrop(
        into: drawable.texture, commands: commands, pipelines: frame.pipelines, uniforms: &uniforms,
        layerA: textureA, layerB: textureB) {
        commands.present(drawable)
      }
      commands.commit()
    } else if newVideoFrame || paletteEncoded {
      commands.commit()
    }
    return newVideoFrame
  }

  private static func encodePalette(
    _ frame: RenderFrame, texture: MTLTexture?, commands: MTLCommandBuffer,
    onPalette: @escaping (BackdropPalette) -> Void
  ) -> Bool {
    guard
      let texture,
      let pipeline = frame.pipelines.palette,
      let buffer = frame.paletteBuffer,
      let encoder = commands.makeComputeCommandEncoder()
    else { return false }

    let size = frame.canvas.drawableSize
    let fit = BackdropLayerParams(texture: texture, heroSize: SIMD2(Float(size.width), Float(size.height)))
    let width = BackdropShaders.paletteWidth
    let height = BackdropShaders.paletteHeight
    let cellTexels = Float(texture.width) * fit.uv.x / Float(width)
    let region = PaletteExtractor.sampleRegion
    var params = BackdropPaletteParams(
      uv: fit.uv,
      region: SIMD4(region.lowerBound, region.upperBound, max(0, log2(max(cellTexels, 1))), 0))

    encoder.setComputePipelineState(pipeline)
    encoder.setTexture(texture, index: 0)
    encoder.setBuffer(buffer, offset: 0, index: 0)
    encoder.setBytes(&params, length: MemoryLayout<BackdropPaletteParams>.stride, index: 1)
    encoder.dispatchThreadgroups(
      MTLSize(width: (width + 7) / 8, height: (height + 3) / 4, depth: 1),
      threadsPerThreadgroup: MTLSize(width: 8, height: 4, depth: 1))
    encoder.endEncoding()

    commands.addCompletedHandler { _ in
      let count = width * height
      let samples = buffer.contents().bindMemory(to: SIMD4<Float>.self, capacity: count)
      if let palette = PaletteExtractor.extract(
        samples: UnsafeBufferPointer(start: samples, count: count), width: width, height: height) {
        onPalette(palette)
      }
    }
    return true
  }
}
