//
//  NumericTextModel.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore
import SwiftUI
import UIKit

final class NumericTextModel: ObservableObject {
  @Published var text = ""
  @Published var color = Color.white
  @Published var fontSize: CGFloat = 12
  @Published var weight: Font.Weight = .semibold
  @Published var alignment: Alignment = .leading
  @Published var countsDown = false
  @Published var tabular = true
}
