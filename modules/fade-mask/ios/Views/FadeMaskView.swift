//
//  FadeMaskView.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore
import UIKit

final class FadeMaskView: ExpoView {
  private static let rampSteps = 10

  private let content = UIView()
  private let horizontal = CAGradientLayer()
  private let vertical = CAGradientLayer()

  private var left: CGFloat = 0
  private var right: CGFloat = 0
  private var top: CGFloat = 0
  private var bottom: CGFloat = 0

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    content.frame = bounds
    content.autoresizingMask = [.flexibleWidth, .flexibleHeight]
    addSubview(content)
    horizontal.startPoint = CGPoint(x: 0, y: 0.5)
    horizontal.endPoint = CGPoint(x: 1, y: 0.5)
    vertical.startPoint = CGPoint(x: 0.5, y: 0)
    vertical.endPoint = CGPoint(x: 0.5, y: 1)
  }

  override func mountChildComponentView(_ childComponentView: UIView, index: Int) {
    content.insertSubview(childComponentView, at: min(index, content.subviews.count))
  }

  override func unmountChildComponentView(_ childComponentView: UIView, index: Int) {
    childComponentView.removeFromSuperview()
  }

  func setFade(left: CGFloat? = nil, right: CGFloat? = nil, top: CGFloat? = nil, bottom: CGFloat? = nil) {
    let next = (
      max(0, left ?? self.left), max(0, right ?? self.right),
      max(0, top ?? self.top), max(0, bottom ?? self.bottom))
    guard next != (self.left, self.right, self.top, self.bottom) else { return }
    (self.left, self.right, self.top, self.bottom) = next
    updateMask()
  }

  override func layoutSubviews() {
    super.layoutSubviews()
    content.frame = bounds
    updateMask()
  }

  private func updateMask() {
    CATransaction.begin()
    CATransaction.setDisableActions(true)
    defer { CATransaction.commit() }

    let size = bounds.size
    let hasHorizontal = size.width > 0 && (left > 0.25 || right > 0.25)
    let hasVertical = size.height > 0 && (top > 0.25 || bottom > 0.25)

    if hasHorizontal {
      horizontal.frame = CGRect(origin: .zero, size: size)
      Self.configure(horizontal, start: left, end: right, length: size.width)
    }
    if hasVertical {
      vertical.frame = CGRect(origin: .zero, size: size)
      Self.configure(vertical, start: top, end: bottom, length: size.height)
    }

    switch (hasHorizontal, hasVertical) {
    case (true, true):
      horizontal.mask = vertical
      content.layer.mask = horizontal
    case (true, false):
      horizontal.mask = nil
      content.layer.mask = horizontal
    case (false, true):
      horizontal.mask = nil
      content.layer.mask = vertical
    case (false, false):
      horizontal.mask = nil
      content.layer.mask = nil
    }
  }

  private static func configure(_ gradient: CAGradientLayer, start: CGFloat, end: CGFloat, length: CGFloat) {
    let total = start + end
    let fit = total > length ? length / total : 1
    let a = Double(start * fit / length)
    let b = Double(end * fit / length)

    var locations: [NSNumber] = []
    var colors: [CGColor] = []
    func stop(_ location: Double, _ alpha: Double) {
      locations.append(NSNumber(value: location))
      colors.append(UIColor(white: 0, alpha: CGFloat(alpha)).cgColor)
    }

    let steps = rampSteps
    if a > 0 {
      for i in 0...steps {
        let t = Double(i) / Double(steps)
        stop(t * a, (1 - cos(Double.pi * t)) / 2)
      }
    } else {
      stop(0, 1)
    }
    if b > 0 {
      for i in 0...steps {
        let t = Double(i) / Double(steps)
        stop(1 - b + t * b, (1 + cos(Double.pi * t)) / 2)
      }
    } else {
      stop(1, 1)
    }
    gradient.locations = locations
    gradient.colors = colors
  }
}
