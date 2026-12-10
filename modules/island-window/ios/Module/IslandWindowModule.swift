//
//  IslandWindowModule.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore

public final class IslandWindowModule: Module {
  public func definition() -> ModuleDefinition {
    Name("IslandWindow")

    View(IslandWindowView.self) {
      Prop("statusBarHidden", false) { (view, hidden: Bool) in
        view.setStatusBarHidden(hidden)
      }
    }
  }
}
