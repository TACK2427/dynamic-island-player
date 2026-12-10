//
//  MediaControlsModule.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import AVFoundation
import ExpoModulesCore

public final class MediaControlsModule: Module {
  private var volumeObservation: NSKeyValueObservation?
  private var routeObserver: NSObjectProtocol?

  public func definition() -> ModuleDefinition {
    Name("MediaControls")

    Constant("isSupported") {
      true
    }

    Events("onVolumeChange", "onRouteChange")

    OnStartObserving("onVolumeChange") {
      self.volumeObservation = AVAudioSession.sharedInstance().observe(\.outputVolume, options: [.new]) {
        [weak self] session, _ in
        self?.sendEvent("onVolumeChange", ["volume": session.outputVolume])
      }
    }

    OnStopObserving("onVolumeChange") {
      self.volumeObservation?.invalidate()
      self.volumeObservation = nil
    }

    OnStartObserving("onRouteChange") {
      self.routeObserver = NotificationCenter.default.addObserver(
        forName: AVAudioSession.routeChangeNotification, object: nil, queue: .main
      ) { [weak self] _ in
        self?.sendEvent("onRouteChange", AudioRoute.current())
      }
    }

    OnStopObserving("onRouteChange") {
      if let observer = self.routeObserver {
        NotificationCenter.default.removeObserver(observer)
      }
      self.routeObserver = nil
    }

    Function("getVolume") { () -> Float in
      AVAudioSession.sharedInstance().outputVolume
    }

    Function("getRoute") { () -> [String: String] in
      AudioRoute.current()
    }

    AsyncFunction("setVolume") { (volume: Float) in
      SystemVolume.set(volume)
    }.runOnQueue(.main)

    View(AirPlayButtonView.self) {
      Prop("tintColor") { (view: AirPlayButtonView, color: UIColor?) in
        view.setTint(color)
      }
      Prop("activeTintColor") { (view: AirPlayButtonView, color: UIColor?) in
        view.setActiveTint(color)
      }
    }

    View(SystemVolumeView.self) {}

    View(VectorGlyphView.self) {
      Prop("name") { (view: VectorGlyphView, name: String?) in
        view.setName(name)
      }
      Prop("tintColor") { (view: VectorGlyphView, color: UIColor?) in
        view.setTint(color)
      }
    }

    View(MorphGlyphView.self) {
      Prop("name") { (view: MorphGlyphView, name: String?) in
        view.setName(name)
      }
      Prop("size") { (view: MorphGlyphView, size: Double) in
        view.setSize(CGFloat(size))
      }
      Prop("weight") { (view: MorphGlyphView, weight: String?) in
        view.setWeight(weight)
      }
      Prop("islandColor") { (view: MorphGlyphView, color: UIColor?) in
        view.setColors(from: color, to: nil)
      }
      Prop("fullColor") { (view: MorphGlyphView, color: UIColor?) in
        view.setColors(from: nil, to: color)
      }
      Prop("mix") { (view: MorphGlyphView, mix: Double) in
        view.setMix(CGFloat(mix))
      }
    }

    View(NumericTextView.self) {
      Prop("text") { (view: NumericTextView, text: String) in
        view.setText(text)
      }
      Prop("fontSize", 12.0) { (view: NumericTextView, size: Double) in
        view.setFontSize(CGFloat(size))
      }
      Prop("weight") { (view: NumericTextView, weight: String?) in
        view.setWeight(weight)
      }
      Prop("align") { (view: NumericTextView, align: String?) in
        view.setAlignment(align)
      }
      Prop("countsDown", false) { (view: NumericTextView, countsDown: Bool) in
        view.setCountsDown(countsDown)
      }
      Prop("tabular", true) { (view: NumericTextView, tabular: Bool) in
        view.setTabular(tabular)
      }
      Prop("textColor") { (view: NumericTextView, color: UIColor?) in
        view.setTextColor(color)
      }
      Prop("islandColor") { (view: NumericTextView, color: UIColor?) in
        view.setColors(island: color, full: nil, islandActive: nil, fullActive: nil)
      }
      Prop("fullColor") { (view: NumericTextView, color: UIColor?) in
        view.setColors(island: nil, full: color, islandActive: nil, fullActive: nil)
      }
      Prop("islandActiveColor") { (view: NumericTextView, color: UIColor?) in
        view.setColors(island: nil, full: nil, islandActive: color, fullActive: nil)
      }
      Prop("fullActiveColor") { (view: NumericTextView, color: UIColor?) in
        view.setColors(island: nil, full: nil, islandActive: nil, fullActive: color)
      }
      Prop("mix", 0.0) { (view: NumericTextView, mix: Double) in
        view.setMix(CGFloat(mix))
      }
      Prop("active", 0.0) { (view: NumericTextView, active: Double) in
        view.setActive(CGFloat(active))
      }
    }

    View(PlayPauseGlyphView.self) {
      Prop("playing") { (view: PlayPauseGlyphView, playing: Bool) in
        view.setPlaying(playing)
      }
      Prop("size") { (view: PlayPauseGlyphView, size: Double) in
        view.setSize(CGFloat(size))
      }
      Prop("weight") { (view: PlayPauseGlyphView, weight: String?) in
        view.setWeight(weight)
      }
      Prop("islandColor") { (view: PlayPauseGlyphView, color: UIColor?) in
        view.setColors(from: color, to: nil)
      }
      Prop("fullColor") { (view: PlayPauseGlyphView, color: UIColor?) in
        view.setColors(from: nil, to: color)
      }
      Prop("mix") { (view: PlayPauseGlyphView, mix: Double) in
        view.setMix(CGFloat(mix))
      }
    }
  }
}
