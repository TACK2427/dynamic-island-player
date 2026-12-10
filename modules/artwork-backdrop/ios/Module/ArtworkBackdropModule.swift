//
//  ArtworkBackdropModule.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore

public final class ArtworkBackdropModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ArtworkBackdrop")

    Constant("isSupported") { () -> Bool in
      BackdropGPU.shared != nil
    }

    OnCreate {
      DispatchQueue.main.async { BackdropGPU.shared?.compileIfNeeded() }
    }

    AsyncFunction("prefetchArtwork") { (url: String, heroAspect: Double, promise: Promise) in
      guard let url = Self.url(from: url) else {
        promise.resolve(nil)
        return
      }
      ArtworkTextureLoader.load(url, heroAspect: CGFloat(heroAspect)) { artwork in
        promise.resolve(artwork?.palette?.payload)
      }
    }

    Function("getCachedPalette") { (url: String) -> [String: Any]? in
      guard let url = Self.url(from: url) else { return nil }
      return ArtworkTextureLoader.cached(url)?.palette?.payload
    }

    AsyncFunction("prefetchVideo") { (url: String, promise: Promise) in
      guard let remote = Self.url(from: url) else {
        promise.resolve(nil)
        return
      }
      VideoCache.fetch(remote) { local in
        promise.resolve(local?.path)
      }
    }

    Function("getCachedVideo") { (url: String) -> String? in
      guard let remote = Self.url(from: url) else { return nil }
      return VideoCache.cached(remote)?.path
    }

    View(ArtworkBackdropView.self) {
      Events("onPaletteChange")

      Prop("imageUrl") { (view: ArtworkBackdropView, url: String?) in
        view.imageUrl = Self.url(from: url)
      }
      Prop("videoUrl") { (view: ArtworkBackdropView, url: String?) in
        view.videoUrl = Self.url(from: url)
      }
      Prop("fadeStart", 0.5) { (view: ArtworkBackdropView, value: Double) in
        guard view.fadeStart != CGFloat(value) else { return }
        view.fadeStart = CGFloat(value)
        view.setNeedsRender()
      }
      Prop("blurRadius", 48.0) { (view: ArtworkBackdropView, value: Double) in
        view.blurRadius = CGFloat(max(0, value))
      }
      Prop("blurCurve", 2.0) { (view: ArtworkBackdropView, value: Double) in
        view.blurCurve = CGFloat(value)
      }
      Prop("saturation", 1.35) { (view: ArtworkBackdropView, value: Double) in
        view.saturation = CGFloat(value)
      }
      Prop("colorStart", 0.2) { (view: ArtworkBackdropView, value: Double) in
        view.colorStart = CGFloat(value)
      }
      Prop("topScrim", 0.18) { (view: ArtworkBackdropView, value: Double) in
        let next = CGFloat(min(max(value, 0), 1))
        guard view.topScrim != next else { return }
        view.topScrim = next
        view.setNeedsRender()
      }
      Prop("fallbackColor") { (view: ArtworkBackdropView, color: UIColor?) in
        view.fallbackColor = color
      }
      Prop("paused", false) { (view: ArtworkBackdropView, paused: Bool) in
        view.paused = paused
        view.updatePlayback()
      }

      OnViewDidUpdateProps { (view: ArtworkBackdropView) in
        view.applyProps()
      }
    }
  }

  private static func url(from string: String?) -> URL? {
    guard let string, !string.isEmpty else { return nil }
    if string.hasPrefix("/") { return URL(fileURLWithPath: string) }
    return URL(string: string)
  }
}
