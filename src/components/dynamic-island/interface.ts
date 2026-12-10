import type {
  TIslandLayout,
  TMorphLayout,
  TPaletteValues,
  TPlayerColors,
  TSize,
  TTrack,
  TTrackColors,
} from "@/constants/interface";
import type { TAnimatedStyle, TPlayer } from "@/hooks/interface";
import type { TBackdropPalette } from "@/modules/artwork-backdrop";
import type { TPaletteHandler } from "../player-backdrop";
import type { ComposedGesture } from "react-native-gesture-handler";
import type { SharedValue } from "react-native-reanimated";

type TPaletteSource = TBackdropPalette | TTrackColors | null | undefined;

type TSampledPalette = {
  key: string;
  palette: TBackdropPalette;
};

type TIslandPalette = {
  colors: TPlayerColors;
  palette: TPaletteValues;
  onPalette: TPaletteHandler;
};

type TMorphLayoutInput = Pick<TIslandLayout, "screen" | "insets" | "top" | "fullRadius"> & {
  expanded: TSize;
};

type TIslandMotion = {
  expanded: boolean;
  live: boolean;
  setLive: (live: boolean) => void;
  expand: () => void;
  collapse: () => void;
  width: SharedValue<number>;
  height: SharedValue<number>;
  lift: SharedValue<number>;
  compactOpacity: SharedValue<number>;
  compactBlur: SharedValue<number>;
  expandedOpacity: SharedValue<number>;
  expandedBlur: SharedValue<number>;
  progress: SharedValue<number>;
  stretch: SharedValue<number>;
};

type TIslandGestureOptions = {
  motion: TIslandMotion;
  morph: TMorphLayout;
};

type TIslandStyles = {
  islandStyle: TAnimatedStyle;
  expandedLayerStyle: TAnimatedStyle;
};

interface IDynamicIsland {
  player: TPlayer;
}

interface ICompactContent {
  track: TTrack;
  playing: boolean;
  size: TSize;
  blur: SharedValue<number>;
  opacity: SharedValue<number>;
}

interface IExpandedContent {
  player: TPlayer;
  layout: TMorphLayout;
  screen: TSize;
  motion: TIslandMotion;
  gesture: ComposedGesture;
  animatedStyle: TAnimatedStyle;
}

export {
  type ICompactContent,
  type IDynamicIsland,
  type IExpandedContent,
  type TIslandGestureOptions,
  type TIslandMotion,
  type TIslandPalette,
  type TIslandStyles,
  type TMorphLayoutInput,
  type TPaletteSource,
  type TSampledPalette,
};
