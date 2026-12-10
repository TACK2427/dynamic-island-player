import type { SharedValue } from "react-native-reanimated";

interface IWaveform {
  playing: boolean;
  height?: number;
  color?: string;
  /** Colour of the last bar; bars blend from `color` to this. Defaults to `color`. */
  colorEnd?: string;
}

interface IWaveformBar {
  levels: SharedValue<number[]>;
  index: number;
  maxHeight: number;
  color: string;
}

export { type IWaveform, type IWaveformBar };
