import type { TAppleArtwork } from "@/providers/apple-music";
import type { SharedValue } from "react-native-reanimated";

type TTrackColors = {
  background: string;
  primaryText: string;
  secondaryText: string;
  tertiaryText: string;
  isDark: boolean;
};

type TAccent = { light: string; deep: string };

type TTrack = {
  id: string;
  title: string;
  artist: string;
  album?: string;
  duration: number;
  color: string;
  colorDeep: string;
  artwork?: string;
  thumbnail?: string;
  video?: string | null;
  colors?: TTrackColors;
  format?: string | null;
};

type TSnapshotTrack = {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  artwork: TAppleArtwork | null;
  video: string | null;
  audioTraits: string[];
};

type TPlayerScheme = "dark" | "light";

type TPlayerColors = {
  page: string;
  ink: string;
  sub: string;
  faint: string;
  track: string;
  highlight: string;
  scheme: TPlayerScheme;
};

type TPaletteValues = {
  page: SharedValue<string>;
  ink: SharedValue<string>;
  sub: SharedValue<string>;
  faint: SharedValue<string>;
  track: SharedValue<string>;
  highlight: SharedValue<string>;
};

type TIslandColors = {
  island: string;
  accent: string;
  primaryText: string;
  secondaryText: string;
  timeText: string;
  progressFill: string;
  progressTrack: string;
  progressFillActive: string;
  progressTrackActive: string;
  timeTextActive: string;
  pressHighlight: string;
  muted: string;
};

type TPair = {
  island: number;
  full: number;
};

type TRange = [number, number];

type TSize = {
  width: number;
  height: number;
};

type TPoint = {
  x: number;
  y: number;
};

type TInsets = {
  top: number;
  bottom: number;
};

type TMorphCover = {
  x: number;
  y: number;
  size: number;
  radius: TPair;
  fadeStart: TPair;
};

type TMorphText = {
  width: number;
  height: number;
  x: TPair;
  y: TPair;
  scale: TPair;
};

type TMorphWave = {
  width: number;
  height: number;
  right: TPair;
  centerY: TPair;
};

type TMorphActions = {
  size: number;
  x: TRange;
  y: number;
};

type TMorphSeek = {
  bottom: TPair;
  trackX: TPair;
  trackWidth: TPair;
  leftX: TPair;
  rightX: TPair;
  timesDy: TPair;
  timeScale: TPair;
};

type TMorphDock = {
  width: number;
  height: number;
  bottom: TPair;
  scale: TPair;
  volumeY: number;
  bottomRowY: number;
  sideX: TRange;
};

type TMorphLayout = {
  screenWidth: number;
  screenHeight: number;
  frameHeight: TPair;
  travel: number;
  heroHeight: number;
  cover: TMorphCover;
  text: TMorphText;
  wave: TMorphWave;
  actions: TMorphActions;
  seek: TMorphSeek;
  dock: TMorphDock;
  route: { x: number };
  star: { x: number };
  grabberBottom: number;
  topGrabberY: number;
};

type TIslandLayout = {
  screen: TSize;
  insets: TInsets;
  centerX: number;
  top: number;
  hasHardwareIsland: boolean;
  compact: TSize;
  expanded: TSize & { radius: number };
  fullRadius: number;
};

type TWaveformBand = {
  base: number;
  swing: number;
  rate: number;
  phase: number;
  kick: number;
  snare: number;
  hat: number;
};

type TSpringState = {
  position: number;
  velocity: number;
};

export {
  type TInsets,
  type TIslandColors,
  type TIslandLayout,
  type TMorphActions,
  type TMorphCover,
  type TMorphDock,
  type TMorphLayout,
  type TMorphSeek,
  type TMorphText,
  type TMorphWave,
  type TPair,
  type TPaletteValues,
  type TPlayerColors,
  type TPlayerScheme,
  type TPoint,
  type TRange,
  type TSize,
  type TSnapshotTrack,
  type TSpringState,
  type TAccent,
  type TTrack,
  type TTrackColors,
  type TWaveformBand,
};
