Pod::Spec.new do |s|
  s.name           = 'IslandWindow'
  s.version        = '1.0.0'
  s.summary        = 'Hosts React views in a window above the status bar.'
  s.description    = 'Renders its children in a transparent overlay window so they receive touches anywhere on screen, including the status bar band around the Dynamic Island.'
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
