//
//  IslandWindowView.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import ExpoModulesCore
import UIKit

final class IslandWindowView: ExpoView {
  private static let fadeDuration: TimeInterval = 0.20

  private let container = PassthroughView()
  private let controller = OverlayViewController()
  private var overlay: OverlayWindow?
  private var touchHandler: UIGestureRecognizer?
  private var sceneActive = UIApplication.shared.applicationState == .active

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    container.backgroundColor = .clear
    container.autoresizingMask = []
    touchHandler = Self.attachTouchHandler(to: container)
    let center = NotificationCenter.default
    center.addObserver(self, selector: #selector(sceneDidDeactivate(_:)), name: UIScene.willDeactivateNotification, object: nil)
    center.addObserver(self, selector: #selector(sceneDidActivate(_:)), name: UIScene.didActivateNotification, object: nil)
  }

  deinit {
    NotificationCenter.default.removeObserver(self)
    let overlay = overlay
    let container = container
    DispatchQueue.main.async {
      container.removeFromSuperview()
      overlay?.isHidden = true
    }
  }

  override func mountChildComponentView(_ childComponentView: UIView, index: Int) {
    container.insertSubview(childComponentView, at: min(index, container.subviews.count))
  }

  override func unmountChildComponentView(_ childComponentView: UIView, index: Int) {
    childComponentView.removeFromSuperview()
  }

  override func didMoveToWindow() {
    super.didMoveToWindow()
    if let scene = window?.windowScene {
      showOverlay(in: scene)
    } else {
      hideOverlay()
    }
  }

  override func layoutSubviews() {
    super.layoutSubviews()
    syncContainerFrame()
  }

  override var frame: CGRect {
    didSet { syncContainerFrame() }
  }

  func setStatusBarHidden(_ hidden: Bool) {
    guard controller.statusBarHidden != hidden else { return }
    controller.statusBarHidden = hidden
    controller.setNeedsStatusBarAppearanceUpdate()
  }

  override func hitTest(_ point: CGPoint, with event: UIEvent?) -> UIView? {
    nil
  }

  private func showOverlay(in scene: UIWindowScene) {
    if overlay?.windowScene !== scene {
      overlay?.isHidden = true
      let window = OverlayWindow(windowScene: scene)
      window.windowLevel = .statusBar + 1
      window.backgroundColor = .clear
      window.rootViewController = controller
      overlay = window
    }

    guard let overlay else { return }
    if container.superview !== controller.view {
      controller.view.addSubview(container)
    }
    overlay.frame = scene.coordinateSpace.bounds
    setOverlayVisible(sceneActive, animated: false)
    syncContainerFrame()
  }

  @objc private func sceneDidDeactivate(_ notification: Notification) {
    guard isOwnScene(notification) else { return }
    sceneActive = false
    setOverlayVisible(false, animated: true)
  }

  @objc private func sceneDidActivate(_ notification: Notification) {
    guard isOwnScene(notification) else { return }
    sceneActive = true
    guard window != nil else { return }
    setOverlayVisible(true, animated: true)
  }

  private func setOverlayVisible(_ visible: Bool, animated: Bool) {
    guard let overlay else { return }
    let target: CGFloat = visible ? 1 : 0
    if visible { overlay.isHidden = false }
    guard animated else {
      overlay.layer.removeAllAnimations()
      overlay.alpha = target
      overlay.isHidden = !visible
      return
    }
    UIView.animate(
      withDuration: Self.fadeDuration,
      delay: 0,
      options: [.beginFromCurrentState, .curveEaseInOut, .allowUserInteraction]
    ) {
      overlay.alpha = target
    } completion: { [weak self] finished in
      guard finished, !visible, self?.sceneActive == false else { return }
      overlay.isHidden = true
    }
  }

  private func isOwnScene(_ notification: Notification) -> Bool {
    guard let scene = notification.object as? UIWindowScene else { return false }
    guard let current = window?.windowScene ?? overlay?.windowScene else { return true }
    return scene === current
  }

  private func hideOverlay() {
    overlay?.isHidden = true
  }

  private func syncContainerFrame() {
    guard window != nil, let overlay else { return }
    let rect = convert(bounds, to: nil)
    container.frame = overlay.convert(rect, from: nil)
  }

  private static func attachTouchHandler(to view: UIView) -> UIGestureRecognizer? {
    guard
      let handlerClass = NSClassFromString("RCTSurfaceTouchHandler") as? NSObject.Type,
      let handler = handlerClass.init() as? UIGestureRecognizer
    else {
      assertionFailure("RCTSurfaceTouchHandler is unavailable; IslandWindow children won't receive touches")
      return nil
    }
    let attach = NSSelectorFromString("attachToView:")
    guard handler.responds(to: attach) else { return nil }
    handler.perform(attach, with: view)
    return handler
  }
}
