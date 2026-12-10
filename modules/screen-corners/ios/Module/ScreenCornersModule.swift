//
//  ScreenCornersModule.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore
import UIKit

public final class ScreenCornersModule: Module {
  public func definition() -> ModuleDefinition {
    Name("ScreenCorners")

    Constant("displayCornerRadius") { () -> Double in
      if Thread.isMainThread {
        return MainActor.assumeIsolated { Self.readCornerRadius() }
      }
      return DispatchQueue.main.sync {
        MainActor.assumeIsolated { Self.readCornerRadius() }
      }
    }
  }
  // This is a private API. There's no such public API to get the screen corner radius. 
  // if you wish to publish this to App Store. Consider using constants.
  
  @MainActor
  private static func readCornerRadius() -> Double {
    let screen = UIApplication.shared.connectedScenes
      .compactMap { ($0 as? UIWindowScene)?.screen }
      .first ?? UIScreen.main
    let key = "_displayCornerRadius"
    guard screen.responds(to: NSSelectorFromString(key)) else { return 0 }
    return (screen.value(forKey: key) as? NSNumber)?.doubleValue ?? 0
  }
}
