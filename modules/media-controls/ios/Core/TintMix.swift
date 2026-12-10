//
//  TintMix.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import UIKit

struct TintMix {
  var from: UIColor = .white
  var to: UIColor = .white
  var mix: CGFloat = 0

  var color: UIColor {
    let t = min(max(mix, 0), 1)
    if t <= 0 { return from }
    if t >= 1 { return to }
    var r0: CGFloat = 0, g0: CGFloat = 0, b0: CGFloat = 0, a0: CGFloat = 0
    var r1: CGFloat = 0, g1: CGFloat = 0, b1: CGFloat = 0, a1: CGFloat = 0
    from.getRed(&r0, green: &g0, blue: &b0, alpha: &a0)
    to.getRed(&r1, green: &g1, blue: &b1, alpha: &a1)
    return UIColor(
      red: r0 + (r1 - r0) * t,
      green: g0 + (g1 - g0) * t,
      blue: b0 + (b1 - b0) * t,
      alpha: a0 + (a1 - a0) * t)
  }
}
