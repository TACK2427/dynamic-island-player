//
//  AirPlayButtonView.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import AVKit
import ExpoModulesCore
import UIKit

final class AirPlayButtonView: ExpoView {
  private let picker = AVRoutePickerView()

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    picker.prioritizesVideoDevices = false
    picker.frame = bounds
    picker.autoresizingMask = [.flexibleWidth, .flexibleHeight]
    addSubview(picker)
  }

  func setTint(_ color: UIColor?) {
    picker.tintColor = color
  }

  func setActiveTint(_ color: UIColor?) {
    picker.activeTintColor = color
  }
}
