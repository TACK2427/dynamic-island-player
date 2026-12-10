Pod::Spec.new do |s|
  s.name           = 'FadeMask'
  s.version        = '1.0.0'
  s.summary        = 'Fades a view out to transparent at its edges with an alpha mask.'
  s.description    = 'A CAGradientLayer alpha mask with eased stops on any of four edges, cheap enough to drive every frame.'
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
end
