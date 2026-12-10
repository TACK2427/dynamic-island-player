//
//  VideoCache.swift
//  Pods
//
//  Created by rit3zh CX on 12/10/26.
//

import CryptoKit
import Foundation

enum VideoCache {
  typealias Completion = (URL?) -> Void

  private static let lock = NSLock()
  private static var inflight: [String: [Completion]] = [:]

  private static let directory: URL = {
    let caches = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask)[0]
    let directory = caches.appendingPathComponent("ArtworkBackdropVideos", isDirectory: true)
    try? FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
    return directory
  }()

  private static let session: URLSession = {
    let configuration = URLSessionConfiguration.default
    configuration.requestCachePolicy = .reloadIgnoringLocalCacheData
    configuration.httpMaximumConnectionsPerHost = 2
    return URLSession(configuration: configuration)
  }()

  private static func file(for remote: URL) -> URL {
    let digest = SHA256.hash(data: Data(remote.absoluteString.utf8))
    let name = digest.map { String(format: "%02x", $0) }.joined()
    let ext = remote.pathExtension.isEmpty ? "mp4" : remote.pathExtension
    return directory.appendingPathComponent(name).appendingPathExtension(ext)
  }

  static func cached(_ remote: URL) -> URL? {
    guard !remote.isFileURL else { return remote }
    let local = file(for: remote)
    return FileManager.default.fileExists(atPath: local.path) ? local : nil
  }

  static func fetch(_ remote: URL, completion: @escaping Completion = { _ in }) {
    if let local = cached(remote) {
      completion(local)
      return
    }
    let key = remote.absoluteString
    lock.lock()
    if inflight[key] != nil {
      inflight[key]?.append(completion)
      lock.unlock()
      return
    }
    inflight[key] = [completion]
    lock.unlock()

    let destination = file(for: remote)
    let finish: (URL?) -> Void = { result in
      DispatchQueue.main.async {
        lock.lock()
        let waiting = inflight.removeValue(forKey: key) ?? []
        lock.unlock()
        waiting.forEach { $0(result) }
      }
    }

    session.downloadTask(with: remote) { temporary, response, _ in
      let ok = (response as? HTTPURLResponse).map { (200..<300).contains($0.statusCode) } ?? false
      guard ok, let temporary else {
        finish(nil)
        return
      }
      do {
        try? FileManager.default.removeItem(at: destination)
        try FileManager.default.moveItem(at: temporary, to: destination)
        finish(destination)
      } catch {
        finish(nil)
      }
    }.resume()
  }
}
