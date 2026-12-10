//
//  DisplayLinkTarget.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore
import Metal
import QuartzCore
import UIKit

final class DisplayLinkTarget: NSObject {
  weak var owner: ArtworkBackdropView?

  init(owner: ArtworkBackdropView) {
    self.owner = owner
  }

  @objc func tick(_ link: CADisplayLink) {
    guard let owner else {
      link.invalidate()
      return
    }
    owner.tick(link)
  }
}
