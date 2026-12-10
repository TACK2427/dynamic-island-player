Pod::Spec.new do |s|
  s.name           = 'MediaControls'
  s.version        = '1.0.0'
  s.summary        = 'Now-playing controls: AirPlay, system volume and morphing SF Symbol glyphs.'
  s.description    = 'An AVRoutePickerView button, the system output volume (read, observed and set through MPVolumeView), and SF Symbol glyphs whose tint blends between two colors from a UI-thread driven mix.'
  s.author         = ''
  s.homepage       = 'https://docs.expo.dev/modules/'
  s.platforms      = { :ios => '16.4' }
  s.source         = { git: '' }
  s.static_framework = true
  s.swift_version  = '5.9'

  s.dependency 'ExpoModulesCore'

  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
  }

  s.source_files = "**/*.{h,m,mm,swift}"
  s.resource_bundles = { 'MediaControlsGlyphs' => ['Glyphs/*.pdf'] }
end
