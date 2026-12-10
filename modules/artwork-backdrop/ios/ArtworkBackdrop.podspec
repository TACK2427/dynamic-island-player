Pod::Spec.new do |s|
  s.name           = 'ArtworkBackdrop'
  s.version        = '1.0.0'
  s.summary        = 'Apple Music style animated artwork backdrop drawn with Metal.'
  s.description    = 'Still or looping video artwork whose lower part melts through a growing Gaussian blur into a page color sampled from the artwork on the GPU.'
  s.author         = ''
  s.homepage       = 'https://docs.expo.dev/modules/'
  s.platforms      = { :ios => '16.4' }
  s.source         = { git: '' }
  s.static_framework = true
  s.swift_version  = '5.9'

  s.dependency 'ExpoModulesCore'
  s.frameworks = 'Metal', 'QuartzCore', 'AVFoundation', 'CoreVideo', 'ImageIO'

  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
  }

  s.source_files = "**/*.{h,m,mm,swift}"
  s.exclude_files = "Shaders/**/*.h"
  s.preserve_paths = "Shaders/**/*.h"
  s.resource_bundles = {
    'ArtworkBackdropShaders' => ['Shaders/**/*.metal'],
  }
end
