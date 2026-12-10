//
//  VectorGlyphView.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore
import UIKit

final class VectorGlyphView: ExpoView {
  private let imageView = UIImageView()
  private var name: String?
  private var renderedSize = CGSize.zero

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    isUserInteractionEnabled = false
    imageView.contentMode = .scaleAspectFit
    imageView.frame = bounds
    imageView.autoresizingMask = [.flexibleWidth, .flexibleHeight]
    addSubview(imageView)
  }

  func setName(_ name: String?) {
    guard name != self.name else { return }
    self.name = name
    renderedSize = .zero
    setNeedsLayout()
  }

  func setTint(_ color: UIColor?) {
    imageView.tintColor = color
  }

  override func layoutSubviews() {
    super.layoutSubviews()
    let size = bounds.size
    guard size != renderedSize, size.width > 0, size.height > 0 else { return }
    renderedSize = size
    let scale = traitCollection.displayScale > 0 ? traitCollection.displayScale : 3
    imageView.image = name.flatMap { VectorGlyphs.image(named: $0, fitting: size, scale: scale) }
  }
}
