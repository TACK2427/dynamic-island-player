//
//  AudioRoute.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import AVFoundation
import UIKit

enum AudioRoute {
  static func current() -> [String: String] {
    let device = UIDevice.current.model
    guard let output = AVAudioSession.sharedInstance().currentRoute.outputs.first else {
      return ["device": device, "name": device, "kind": "device"]
    }
    return ["device": device, "name": output.portName, "kind": kind(of: output.portType)]
  }

  private static func kind(of port: AVAudioSession.Port) -> String {
    switch port {
    case .builtInSpeaker, .builtInReceiver:
      return "device"
    case .airPlay:
      return "airplay"
    case .bluetoothA2DP, .bluetoothLE, .bluetoothHFP:
      return "bluetooth"
    case .headphones, .usbAudio, .lineOut, .HDMI, .carAudio:
      return "wired"
    default:
      return "other"
    }
  }
}
