import { requireNativeView, requireOptionalNativeModule } from "expo";
import type { ComponentType } from "react";
import Animated from "react-native-reanimated";
import {
  MEDIA_CONTROLS_AIR_PLAY_VIEW,
  MEDIA_CONTROLS_MODULE_NAME,
  MEDIA_CONTROLS_MORPH_GLYPH_VIEW,
  MEDIA_CONTROLS_NUMERIC_TEXT_VIEW,
  MEDIA_CONTROLS_PLAY_PAUSE_VIEW,
  MEDIA_CONTROLS_SYSTEM_VOLUME_VIEW,
  MEDIA_CONTROLS_VECTOR_GLYPH_VIEW,
} from "./constants/media-controls.const";
import type {
  IAirPlayButton,
  IMorphGlyph,
  IPlayPauseGlyph,
  ISystemVolumeHost,
  IVectorGlyph,
  TMediaControlsModule,
  TNativeGlyph,
  TNativeNumericText,
  TProcessed,
} from "./interface";

const nativeModule = requireOptionalNativeModule<TMediaControlsModule>(
  MEDIA_CONTROLS_MODULE_NAME,
);
const isMediaControlsSupported = nativeModule?.isSupported ?? false;

const nativeView = <P>(name: string): ComponentType<P> | null =>
  isMediaControlsSupported
    ? requireNativeView<P>(MEDIA_CONTROLS_MODULE_NAME, name)
    : null;

const NativeAirPlayButton: ComponentType<TProcessed<IAirPlayButton>> | null =
  nativeView<TProcessed<IAirPlayButton>>(MEDIA_CONTROLS_AIR_PLAY_VIEW);

const NativeSystemVolume: ComponentType<ISystemVolumeHost> | null =
  nativeView<ISystemVolumeHost>(MEDIA_CONTROLS_SYSTEM_VOLUME_VIEW);

const NativeMorphGlyph: ComponentType<TProcessed<IMorphGlyph>> | null =
  nativeView<TProcessed<IMorphGlyph>>(MEDIA_CONTROLS_MORPH_GLYPH_VIEW);

const NativePlayPauseGlyph: ComponentType<TProcessed<IPlayPauseGlyph>> | null =
  nativeView<TProcessed<IPlayPauseGlyph>>(MEDIA_CONTROLS_PLAY_PAUSE_VIEW);

const NativeNumericText: ComponentType<Record<string, unknown>> | null =
  nativeView<Record<string, unknown>>(MEDIA_CONTROLS_NUMERIC_TEXT_VIEW);

const NativeVectorGlyph: ComponentType<TProcessed<IVectorGlyph>> | null =
  isMediaControlsSupported && typeof nativeModule?.getRoute === "function"
    ? requireNativeView<TProcessed<IVectorGlyph>>(
        MEDIA_CONTROLS_MODULE_NAME,
        MEDIA_CONTROLS_VECTOR_GLYPH_VIEW,
      )
    : null;

const isVectorGlyphSupported: boolean = NativeVectorGlyph != null;

const AnimatedNumericText = (
  NativeNumericText ? Animated.createAnimatedComponent(NativeNumericText) : null
) as TNativeNumericText | null;
const AnimatedMorphGlyph = (
  NativeMorphGlyph ? Animated.createAnimatedComponent(NativeMorphGlyph) : null
) as TNativeGlyph<IMorphGlyph> | null;
const AnimatedPlayPauseGlyph = (
  NativePlayPauseGlyph
    ? Animated.createAnimatedComponent(NativePlayPauseGlyph)
    : null
) as TNativeGlyph<IPlayPauseGlyph> | null;

export {
  AnimatedMorphGlyph,
  AnimatedNumericText,
  AnimatedPlayPauseGlyph,
  isMediaControlsSupported,
  isVectorGlyphSupported,
  NativeAirPlayButton,
  nativeModule,
  NativeSystemVolume,
  NativeVectorGlyph,
};
