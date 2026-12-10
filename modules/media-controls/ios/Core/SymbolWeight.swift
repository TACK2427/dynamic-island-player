//
//  SymbolWeight.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import UIKit

enum SymbolWeight {
  static func named(_ name: String?) -> UIImage.SymbolWeight {
    PlayPauseSymbol.weight(named: name)
  }
}
