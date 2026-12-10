import type {
  TMorphLayout,
  TPaletteValues,
  TPlayerColors,
  TTrack,
} from "@/constants/interface";
import type { TAnimatedStyle, TPlayer } from "@/hooks/interface";
import type { TBackdropLook } from "@/modules/artwork-backdrop";
import type { TPaletteHandler } from "../player-backdrop";
import type { ComposedGesture } from "react-native-gesture-handler";
import type { DerivedValue, SharedValue } from "react-native-reanimated";

type TPlayerMorphOptions = {
  layout: TMorphLayout;
  progress: SharedValue<number>;
  stretch: SharedValue<number>;
  palette: TPaletteValues;
};

type TPlayerMorph = {
  frame: DerivedValue<number>;
  extras: DerivedValue<number>;
  extrasStyle: TAnimatedStyle;
  pageStyle: TAnimatedStyle;
};

type TCoverWindowOptions = {
  width: number;
  height: number;
  layout: TMorphLayout;
  progress: SharedValue<number>;
  isPlaying: boolean;
};

type TCoverWindowMotion = {
  coverRadius: DerivedValue<number>;
  windowStyle: TAnimatedStyle;
  clipStyle: TAnimatedStyle;
  liveCoverStyle: TAnimatedStyle;
  stillCoverStyle: TAnimatedStyle;
  look: Partial<TBackdropLook>;
};

type TCoverFrame = {
  x: number;
  y: number;
  scale: number;
  clip: number;
  radius: number;
};

type TTitleMotion = {
  textStyle: TAnimatedStyle;
  titleFadeStyle: TAnimatedStyle;
  titleBlur: DerivedValue<number>;
  titleColor: TAnimatedStyle;
  artistColor: TAnimatedStyle;
  titleInk: DerivedValue<number>;
  artistInk: DerivedValue<number>;
};

type TSideFlight = {
  flight: DerivedValue<number>;
  arrival: DerivedValue<number>;
  flightBlur: DerivedValue<number>;
  flightTint: DerivedValue<number>;
};

type TFavorite = {
  favorite: boolean;
  toggleFavorite: () => void;
};

type TFrameOffset = {
  left: number;
  top: number;
};

interface IPlayerContent {
  width: number;
  height: number;
  player: TPlayer;
  layout: TMorphLayout;
  progress: SharedValue<number>;
  stretch: SharedValue<number>;
  gesture: ComposedGesture;
  colors: TPlayerColors;
  palette: TPaletteValues;
  playing: boolean;
  live: boolean;
  videoUrl: string | null;
  onPalette: TPaletteHandler;
}

interface ICoverWindow {
  width: number;
  height: number;
  track: TTrack;
  layout: TMorphLayout;
  progress: SharedValue<number>;
  isPlaying: boolean;
  playing: boolean;
  videoUrl: string | null;
  colors: TPlayerColors;
  pageStyle: TAnimatedStyle;
  onPalette: TPaletteHandler;
}

interface IPlayerTitle {
  title: string;
  artist: string;
  layout: TMorphLayout;
  progress: SharedValue<number>;
  palette: TPaletteValues;
}

interface IPlayerWave {
  layout: TMorphLayout;
  progress: SharedValue<number>;
  playing: boolean;
  color: string;
  colorEnd: string;
}

interface IGlassActions {
  size: number;
  gap: number;
  colors: TPlayerColors;
  visibility: DerivedValue<number>;
  favorite: boolean;
  onFavorite: () => void;
  starArrival?: DerivedValue<number>;
}

interface IPlayerActions {
  layout: TMorphLayout;
  progress: SharedValue<number>;
  extras: DerivedValue<number>;
  live: boolean;
  colors: TPlayerColors;
  favorite: boolean;
  onFavorite: () => void;
  arrival: DerivedValue<number>;
}

interface IPlayerDock {
  player: TPlayer;
  layout: TMorphLayout;
  centerX: number;
  frame: DerivedValue<number>;
  progress: SharedValue<number>;
  palette: TPaletteValues;
  colors: TPlayerColors;
  live: boolean;
  extras: DerivedValue<number>;
  extrasStyle: TAnimatedStyle;
  arrival: DerivedValue<number>;
}

interface ISideFlight {
  layout: TMorphLayout;
  centerX: number;
  frame: DerivedValue<number>;
  progress: SharedValue<number>;
  flight: TSideFlight;
  colors: TPlayerColors;
}

interface IStarFlight extends ISideFlight {
  live: boolean;
  favorite: boolean;
  onFavorite: () => void;
}

interface ITopGrabber {
  centerX: number;
  top: number;
  color: string;
  progress: SharedValue<number>;
}

interface IIslandGrabber {
  centerX: number;
  bottom: number;
  frame: DerivedValue<number>;
  progress: SharedValue<number>;
}

export {
  type ICoverWindow,
  type IGlassActions,
  type IIslandGrabber,
  type IPlayerActions,
  type IPlayerContent,
  type IPlayerDock,
  type IPlayerTitle,
  type IPlayerWave,
  type ISideFlight,
  type IStarFlight,
  type ITopGrabber,
  type TCoverFrame,
  type TCoverWindowMotion,
  type TCoverWindowOptions,
  type TFavorite,
  type TFrameOffset,
  type TPlayerMorph,
  type TPlayerMorphOptions,
  type TSideFlight,
  type TTitleMotion,
};
