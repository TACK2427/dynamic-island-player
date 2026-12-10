//
//  PlayPauseSymbol.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import UIKit

enum PlayPauseSymbol {
  static func weight(named name: String?) -> UIImage.SymbolWeight {
    switch name {
    case "ultraLight": return .ultraLight
    case "thin": return .thin
    case "light": return .light
    case "medium": return .medium
    case "semibold": return .semibold
    case "bold": return .bold
    case "heavy": return .heavy
    case "black": return .black
    default: return .regular
    }
  }
}
