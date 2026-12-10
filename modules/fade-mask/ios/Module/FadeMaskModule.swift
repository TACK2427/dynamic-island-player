//
//  FadeMaskModule.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore

public final class FadeMaskModule: Module {
  public func definition() -> ModuleDefinition {
    Name("FadeMask")

    View(FadeMaskView.self) {
      Prop("fadeLeft", 0.0) { (view: FadeMaskView, value: Double) in
        view.setFade(left: CGFloat(value))
      }
      Prop("fadeRight", 0.0) { (view: FadeMaskView, value: Double) in
        view.setFade(right: CGFloat(value))
      }
      Prop("fadeTop", 0.0) { (view: FadeMaskView, value: Double) in
        view.setFade(top: CGFloat(value))
      }
      Prop("fadeBottom", 0.0) { (view: FadeMaskView, value: Double) in
        view.setFade(bottom: CGFloat(value))
      }
    }
  }
}
