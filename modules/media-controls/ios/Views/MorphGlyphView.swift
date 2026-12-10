//
//  MorphGlyphView.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore
import UIKit

final class MorphGlyphView: ExpoView {
  private let imageView = UIImageView()
  private var name: String?
  private var pointSize: CGFloat = 24
  private var weight: UIImage.SymbolWeight = .regular
  private var tint = TintMix()

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    isUserInteractionEnabled = false
    imageView.contentMode = .center
    imageView.isAccessibilityElement = false
    imageView.frame = bounds
    imageView.autoresizingMask = [.flexibleWidth, .flexibleHeight]
    addSubview(imageView)
    applyTint(animated: false)
  }

  func setName(_ value: String?) {
    guard value != name else { return }
    name = value
    redraw()
  }

  func setSize(_ value: CGFloat) {
    guard value > 0, value != pointSize else { return }
    pointSize = value
    redraw()
  }

  func setWeight(_ value: String?) {
    let next = SymbolWeight.named(value)
    guard next != weight else { return }
    weight = next
    redraw()
  }

  func setColors(from: UIColor?, to: UIColor?) {
    let nextFrom = from ?? tint.from
    let nextTo = to ?? tint.to
    guard nextFrom != tint.from || nextTo != tint.to else { return }
    tint.from = nextFrom
    tint.to = nextTo
    applyTint(animated: window != nil)
  }

  func setMix(_ value: CGFloat) {
    guard value != tint.mix else { return }
    tint.mix = value
    applyTint(animated: false)
  }

  private func redraw() {
    guard let name else {
      imageView.image = nil
      return
    }
    let configuration = UIImage.SymbolConfiguration(pointSize: pointSize, weight: weight, scale: .default)
    imageView.image = UIImage(systemName: name, withConfiguration: configuration)
  }

  private func applyTint(animated: Bool) {
    let color = tint.color
    guard animated else {
      imageView.tintColor = color
      return
    }
    UIView.transition(with: imageView, duration: 0.3, options: [.transitionCrossDissolve, .allowUserInteraction]) {
      self.imageView.tintColor = color
    }
  }
}
