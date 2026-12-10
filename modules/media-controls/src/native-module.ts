import type { ComponentType } from "react";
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

const nativeModule: TMediaControlsModule | null = null;
const isMediaControlsSupported: boolean = false;
const NativeAirPlayButton: ComponentType<TProcessed<IAirPlayButton>> | null =
  null;

const NativeSystemVolume: ComponentType<ISystemVolumeHost> | null = null;
const NativeVectorGlyph: ComponentType<TProcessed<IVectorGlyph>> | null = null;
const isVectorGlyphSupported: boolean = false;
const AnimatedNumericText: TNativeNumericText | null = null;
const AnimatedMorphGlyph: TNativeGlyph<IMorphGlyph> | null = null;
const AnimatedPlayPauseGlyph: TNativeGlyph<IPlayPauseGlyph> | null = null;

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
