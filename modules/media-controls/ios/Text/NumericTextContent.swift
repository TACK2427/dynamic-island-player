//
//  NumericTextContent.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore
import SwiftUI
import UIKit

struct NumericTextContent: View {
  @ObservedObject var model: NumericTextModel

  var body: some View {
    Text(model.text)
      .font(font)
      .foregroundStyle(model.color)
      .lineLimit(1)
      .fixedSize()
      .contentTransition(.numericText(countsDown: model.countsDown))
      .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: model.alignment)
  }

  private var font: Font {
    let base = Font.system(size: model.fontSize, weight: model.weight)
    return model.tabular ? base.monospacedDigit() : base
  }
}
