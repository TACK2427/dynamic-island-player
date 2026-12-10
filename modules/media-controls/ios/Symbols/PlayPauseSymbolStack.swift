//
//  PlayPauseSymbolStack.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import UIKit

final class PlayPauseSymbolStack: UIView {
  private static let awayScale: CGFloat = 0.5
  private static let swapDuration: TimeInterval = 0.34
  private static let swapDamping: CGFloat = 0.86

  private let playView = UIImageView()
  private let pauseView = UIImageView()
  private(set) var playing = false
  private var pointSize: CGFloat = 44
  private var weight: UIImage.SymbolWeight = .regular

  private static var replaces: Bool {
    if #available(iOS 17.0, *) { return true }
    return false
  }

  override init(frame: CGRect) {
    super.init(frame: frame)
    isUserInteractionEnabled = false
    let views = Self.replaces ? [playView] : [playView, pauseView]
    for view in views {
      view.contentMode = .center
      view.isAccessibilityElement = false
      addSubview(view)
    }
    redraw(animated: false)
    place(animated: false)
  }

  required init?(coder: NSCoder) {
    fatalError("init(coder:) is not supported")
  }

  override func layoutSubviews() {
    super.layoutSubviews()
    for view in [playView, pauseView] {
      view.bounds = bounds
      view.center = CGPoint(x: bounds.midX, y: bounds.midY)
    }
  }

  func setPlaying(_ value: Bool, animated: Bool) {
    guard value != playing else { return }
    playing = value
    if Self.replaces {
      redraw(animated: animated)
    } else {
      place(animated: animated)
    }
  }

  func setPointSize(_ value: CGFloat) {
    guard value > 0, value != pointSize else { return }
    pointSize = value
    redraw(animated: false)
  }

  func setWeight(_ value: UIImage.SymbolWeight) {
    guard value != weight else { return }
    weight = value
    redraw(animated: false)
  }

  func setTint(_ color: UIColor, animated: Bool) {
    guard animated else {
      tintColor = color
      return
    }
    UIView.transition(with: self, duration: 0.25, options: [.transitionCrossDissolve, .allowUserInteraction]) {
      self.tintColor = color
    }
  }

  private func symbol(_ name: String) -> UIImage? {
    let configuration = UIImage.SymbolConfiguration(pointSize: pointSize, weight: weight, scale: .default)
    return UIImage(systemName: name, withConfiguration: configuration)
  }

  private func redraw(animated: Bool) {
    guard #available(iOS 17.0, *) else {
      playView.image = symbol("play.fill")
      pauseView.image = symbol("pause.fill")
      return
    }
    guard let image = symbol(playing ? "pause.fill" : "play.fill") else { return }
    if animated, playView.image != nil {
      playView.setSymbolImage(image, contentTransition: .replace.downUp)
    } else {
      playView.image = image
    }
  }

  private func place(animated: Bool) {
    guard !Self.replaces else { return }
    let shown = playing ? pauseView : playView
    let hidden = playing ? playView : pauseView
    let apply = {
      shown.alpha = 1
      shown.transform = .identity
      hidden.alpha = 0
      hidden.transform = CGAffineTransform(scaleX: Self.awayScale, y: Self.awayScale)
    }
    guard animated else {
      apply()
      return
    }
    let animator = UIViewPropertyAnimator(duration: Self.swapDuration, dampingRatio: Self.swapDamping, animations: apply)
    animator.isUserInteractionEnabled = true
    animator.startAnimation()
  }
}
