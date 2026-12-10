//
//  PlayPauseGlyphView.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore
import UIKit

final class PlayPauseGlyphView: ExpoView {
  private let stack = PlayPauseSymbolStack()
  private var hasPlaying = false
  private var tint = TintMix()

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    isUserInteractionEnabled = false
    stack.frame = bounds
    stack.autoresizingMask = [.flexibleWidth, .flexibleHeight]
    addSubview(stack)
    stack.setTint(tint.color, animated: false)
  }

  func setPlaying(_ value: Bool) {
    stack.setPlaying(value, animated: window != nil && hasPlaying)
    hasPlaying = true
  }

  func setSize(_ value: CGFloat) { stack.setPointSize(value) }
  func setWeight(_ value: String?) { stack.setWeight(SymbolWeight.named(value)) }

  func setColors(from: UIColor?, to: UIColor?) {
    let nextFrom = from ?? tint.from
    let nextTo = to ?? tint.to
    guard nextFrom != tint.from || nextTo != tint.to else { return }
    tint.from = nextFrom
    tint.to = nextTo
    stack.setTint(tint.color, animated: window != nil)
  }

  func setMix(_ value: CGFloat) {
    guard value != tint.mix else { return }
    tint.mix = value
    stack.setTint(tint.color, animated: false)
  }
}
