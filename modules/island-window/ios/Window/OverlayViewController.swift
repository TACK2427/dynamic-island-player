//
//  OverlayViewController.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore
import UIKit

final class OverlayViewController: UIViewController {
  var statusBarHidden = false

  override func loadView() {
    view = PassthroughView()
    view.backgroundColor = .clear
  }

  override var prefersStatusBarHidden: Bool { statusBarHidden }
  override var preferredStatusBarUpdateAnimation: UIStatusBarAnimation { .fade }
}
