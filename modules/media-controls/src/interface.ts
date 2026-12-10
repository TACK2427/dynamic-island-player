import type { EventSubscription } from "expo";
import type { ComponentType } from "react";
import type { ColorValue, ProcessedColorValue, ViewProps } from "react-native";

type TSymbolWeight =
  | "ultraLight"
  | "thin"
  | "light"
  | "regular"
  | "medium"
  | "semibold"
  | "bold"
  | "heavy"
  | "black";
type TAudioRouteKind = "device" | "airplay" | "bluetooth" | "wired" | "other";
type TAudioRoute = {
  device: string;
  name: string;
  kind: TAudioRouteKind;
};
type TVolumeChangeEvent = {
  volume: number;
};
type TMediaControlsEvents = {
  onVolumeChange: (event: TVolumeChangeEvent) => void;
  onRouteChange: (event: TAudioRoute) => void;
};
type TMediaControlsModule = {
  readonly isSupported: boolean;
  addListener<K extends keyof TMediaControlsEvents>(
    eventName: K,
    listener: TMediaControlsEvents[K],
  ): EventSubscription;
  getVolume(): number;
  setVolume(volume: number): Promise<void>;
  getRoute?: () => TAudioRoute;
};
type TTintMix = {
  islandColor?: ColorValue;
  fullColor?: ColorValue;
  mix?: number;
};

type TProcessedTint = {
  islandColor: ProcessedColorValue | null | undefined;
  fullColor: ProcessedColorValue | null | undefined;
};

type TProcessedNumericColors = TProcessedTint & {
  islandActiveColor: ProcessedColorValue | null | undefined;
  fullActiveColor: ProcessedColorValue | null | undefined;
};
type TProcessed<T> = Omit<
  T,
  "tintColor" | "activeTintColor" | "islandColor" | "fullColor"
> & {
  tintColor?: ProcessedColorValue | null;
  activeTintColor?: ProcessedColorValue | null;
  islandColor?: ProcessedColorValue | null;
  fullColor?: ProcessedColorValue | null;
};
interface IAirPlayButton extends Omit<ViewProps, "children"> {
  tintColor?: ColorValue;
  activeTintColor?: ColorValue;
}
interface IVectorGlyph extends Omit<ViewProps, "children"> {
  name: string;
  tintColor?: ColorValue;
}

interface ISystemVolumeHost extends Omit<ViewProps, "children"> {}
interface IMorphGlyph extends Omit<ViewProps, "children">, TTintMix {
  name: string;
  size?: number;
  weight?: TSymbolWeight;
}
interface IPlayPauseGlyph extends Omit<ViewProps, "children">, TTintMix {
  playing: boolean;
  size?: number;
  weight?: TSymbolWeight;
}
interface INumericText extends Omit<ViewProps, "children"> {
  text: string;
  fontSize?: number;
  weight?: TSymbolWeight;
  align?: "left" | "center" | "right";
  countsDown?: boolean;
  tabular?: boolean;
  textColor?: number | null;
  islandColor?: ColorValue;
  fullColor?: ColorValue;
  islandActiveColor?: ColorValue;
  fullActiveColor?: ColorValue;
  mix?: number;
  active?: number;
}
type TNumericColors = Pick<
  INumericText,
  "islandColor" | "fullColor" | "islandActiveColor" | "fullActiveColor"
>;

type TNativeNumericText = ComponentType<
  Omit<
    INumericText,
    "islandColor" | "fullColor" | "islandActiveColor" | "fullActiveColor"
  > & {
    islandColor?: ProcessedColorValue | null;
    fullColor?: ProcessedColorValue | null;
    islandActiveColor?: ProcessedColorValue | null;
    fullActiveColor?: ProcessedColorValue | null;
    animatedProps?: unknown;
  }
>;

type TNativeGlyph<P extends TTintMix> = ComponentType<
  Omit<P, "islandColor" | "fullColor" | "mix"> & {
    islandColor?: ProcessedColorValue | null;
    fullColor?: ProcessedColorValue | null;
    mix?: number;
    animatedProps?: unknown;
  }
>;

export {
  type IAirPlayButton,
  type IMorphGlyph,
  type INumericText,
  type IPlayPauseGlyph,
  type ISystemVolumeHost,
  type IVectorGlyph,
  type TAudioRoute,
  type TAudioRouteKind,
  type TMediaControlsEvents,
  type TMediaControlsModule,
  type TNativeGlyph,
  type TNativeNumericText,
  type TNumericColors,
  type TProcessed,
  type TProcessedNumericColors,
  type TProcessedTint,
  type TSymbolWeight,
  type TTintMix,
  type TVolumeChangeEvent,
};
