//
//  NumericTextView.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore
import SwiftUI
import UIKit

final class NumericTextView: ExpoView {
  private let model = NumericTextModel()
  private lazy var host: UIHostingController<NumericTextContent> = {
    let controller = UIHostingController(rootView: NumericTextContent(model: model))
    controller.view.backgroundColor = .clear
    controller.safeAreaRegions = []
    return controller
  }()

  private var rest = TintMix()
  private var held = TintMix()
  private var active: CGFloat = 0
  private var override: UIColor?
  private var hasText = false

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    isUserInteractionEnabled = false
    clipsToBounds = false
    host.view.isUserInteractionEnabled = false
    host.view.clipsToBounds = false
    host.view.frame = bounds
    host.view.autoresizingMask = [.flexibleWidth, .flexibleHeight]
    addSubview(host.view)
  }

  override func layoutSubviews() {
    super.layoutSubviews()
    host.view.frame = bounds
  }

  func setText(_ value: String) {
    guard value != model.text else { return }
    if hasText, window != nil {
      withAnimation(.spring(response: 0.4, dampingFraction: 1)) { model.text = value }
    } else {
      model.text = value
    }
    hasText = true
  }

  func setFontSize(_ value: CGFloat) { if value > 0, value != model.fontSize { model.fontSize = value } }
  func setWeight(_ value: String?) { model.weight = Self.weight(value) }
  func setCountsDown(_ value: Bool) { if value != model.countsDown { model.countsDown = value } }
  func setTabular(_ value: Bool) { if value != model.tabular { model.tabular = value } }

  func setTextColor(_ value: UIColor?) {
    guard value != override else { return }
    override = value
    applyColor()
  }

  func setAlignment(_ value: String?) {
    let next: Alignment = value == "right" ? .trailing : value == "center" ? .center : .leading
    if next != model.alignment { model.alignment = next }
  }

  func setColors(island: UIColor?, full: UIColor?, islandActive: UIColor?, fullActive: UIColor?) {
    if let island { rest.from = island }
    if let full { rest.to = full }
    if let islandActive { held.from = islandActive }
    if let fullActive { held.to = fullActive }
    applyColor()
  }

  func setMix(_ value: CGFloat) {
    guard value != rest.mix else { return }
    rest.mix = value
    held.mix = value
    applyColor()
  }

  func setActive(_ value: CGFloat) {
    guard value != active else { return }
    active = value
    applyColor()
  }

  private func applyColor() {
    if let override {
      model.color = Color(uiColor: override)
      return
    }
    var blend = TintMix()
    blend.from = rest.color
    blend.to = held.color
    blend.mix = active
    model.color = Color(uiColor: blend.color)
  }

  private static func weight(_ name: String?) -> Font.Weight {
    switch name {
    case "ultraLight": return .ultraLight
    case "thin": return .thin
    case "light": return .light
    case "regular": return .regular
    case "medium": return .medium
    case "bold": return .bold
    case "heavy": return .heavy
    case "black": return .black
    default: return .semibold
    }
  }
}
