import type {
  TMorphLayout,
  TMorphSeek,
  TPaletteValues,
  TPlayerColors,
} from "@/constants/interface";
import type { TAnimatedStyle } from "@/hooks/interface";
import type { GestureResponderEvent } from "react-native";
import type { DerivedValue, SharedValue } from "react-native-reanimated";

type TTimeAlign = "left" | "right";

type TSeekGrab = {
  x: number;
  value: number;
  width: number;
};

type TSeekScrubOptions = {
  elapsed: number;
  duration: number;
  onSeek: (seconds: number) => void;
  seek: TMorphSeek;
  progress: SharedValue<number>;
};

type TSeekScrub = {
  value: SharedValue<number>;
  active: SharedValue<number>;
  shown: number;
  onGrant: (event: GestureResponderEvent) => void;
  onMove: (event: GestureResponderEvent) => void;
  onRelease: (event: GestureResponderEvent) => void;
  onTerminate: (event: GestureResponderEvent) => void;
};

type TSeekBarStylesOptions = {
  seek: TMorphSeek;
  progress: SharedValue<number>;
  frame: DerivedValue<number>;
  palette: TPaletteValues;
  value: SharedValue<number>;
  active: SharedValue<number>;
};

type TSeekBarStyles = {
  rowStyle: TAnimatedStyle;
  barStyle: TAnimatedStyle;
  trackStyle: TAnimatedStyle;
  fillStyle: TAnimatedStyle;
  timeColor: TAnimatedStyle;
  leftTimeStyle: TAnimatedStyle;
  rightTimeStyle: TAnimatedStyle;
};

interface IMorphSeekBar {
  elapsed: number;
  duration: number;
  onSeek: (seconds: number) => void;
  layout: TMorphLayout;
  progress: SharedValue<number>;
  frame: DerivedValue<number>;
  palette: TPaletteValues;
  colors: TPlayerColors;
  format?: string | null;
  formatColor: string;
  extrasStyle: TAnimatedStyle;
}

interface ITimeLabel {
  text: string;
  align: TTimeAlign;
  countsDown?: boolean;
  colors: TPlayerColors;
  progress: SharedValue<number>;
  active: SharedValue<number>;
  fallbackStyle: TAnimatedStyle;
}

interface IFormatMark {
  format: string;
  color: string;
}

export {
  type IFormatMark,
  type IMorphSeekBar,
  type ITimeLabel,
  type TSeekBarStyles,
  type TSeekBarStylesOptions,
  type TSeekGrab,
  type TSeekScrub,
  type TSeekScrubOptions,
  type TTimeAlign,
};
