import { AirPlayButton } from "./src/air-play-button";
import { useAudioRoute } from "./src/hooks/use-audio-route";
import { useSystemVolume } from "./src/hooks/use-system-volume";
import {
  AnimatedMorphGlyph,
  AnimatedNumericText,
  AnimatedPlayPauseGlyph,
  isMediaControlsSupported,
  isVectorGlyphSupported,
} from "./src/native-module";
import { SystemVolumeHost } from "./src/system-volume-host";
import { numericTextColors } from "./src/utils/numeric-text-colors.util";
import { getSystemVolume, setSystemVolume } from "./src/utils/system-volume.util";
import { tintColors } from "./src/utils/tint-colors.util";
import { VectorGlyph } from "./src/vector-glyph";

export {
  type IAirPlayButton,
  type IMorphGlyph,
  type INumericText,
  type IPlayPauseGlyph,
  type ISystemVolumeHost,
  type IVectorGlyph,
  type TAudioRoute,
  type TNativeGlyph,
  type TNativeNumericText,
  type TSymbolWeight,
  type TTintMix,
} from "./src/interface";

export {
  AirPlayButton,
  AnimatedMorphGlyph,
  AnimatedNumericText,
  AnimatedPlayPauseGlyph,
  getSystemVolume,
  isMediaControlsSupported,
  isVectorGlyphSupported,
  numericTextColors,
  setSystemVolume,
  SystemVolumeHost,
  tintColors,
  useAudioRoute,
  useSystemVolume,
  VectorGlyph,
};
