//
//  SystemVolumeView.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore
import MediaPlayer
import UIKit

final class SystemVolumeView: ExpoView {
  static weak var current: SystemVolumeView?

  private let volumeView = MPVolumeView(frame: CGRect(x: 0, y: 0, width: 1, height: 1))

  var slider: UISlider? {
    volumeView.subviews.compactMap { $0 as? UISlider }.first
  }

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    isUserInteractionEnabled = false
    volumeView.alpha = 0.01
    addSubview(volumeView)
  }

  override func didMoveToWindow() {
    super.didMoveToWindow()
    if window != nil {
      Self.current = self
    } else if Self.current === self {
      Self.current = nil
    }
  }
}
