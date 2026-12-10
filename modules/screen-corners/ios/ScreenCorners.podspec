Pod::Spec.new do |s|
  s.name           = 'ScreenCorners'
  s.version        = '1.0.0'
  s.summary        = 'Reads the corner radius of the device display.'
  s.description    = 'Exposes the physical display corner radius so UI can be drawn concentric with the bezel.'
  s.author         = ''
  s.homepage       = 'https://docs.expo.dev/modules/'
  s.platforms      = { :ios => '16.4' }
  s.source         = { git: '' }
  s.static_framework = true

  s.dependency 'ExpoModulesCore'

  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
  }

  s.source_files = "**/*.{h,m,mm,swift}"
end
