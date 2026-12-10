//
//  SystemVolume.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore
import MediaPlayer
import UIKit

enum SystemVolume {
  private static let detached = MPVolumeView(frame: .zero)

  static func set(_ volume: Float) {
    let slider = SystemVolumeView.current?.slider
      ?? detached.subviews.compactMap { $0 as? UISlider }.first
    slider?.value = min(max(volume, 0), 1)
  }
}
