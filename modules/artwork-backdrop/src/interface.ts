import type { ColorValue, ProcessedColorValue, ViewProps } from "react-native";

type TBackdropPalette = {
  background: string;
  primaryText: string;
  secondaryText: string;
  tertiaryText: string;
  quaternaryText: string;
  isDark: boolean;
};

type TBackdropLook = {
  fadeStart?: number;
  blurRadius?: number;
  blurCurve?: number;
  saturation?: number;
  colorStart?: number;
  topScrim?: number;
};

type TPaletteChangeEvent = {
  nativeEvent: TBackdropPalette;
};

type TArtworkBackdropModule = {
  readonly isSupported: boolean;
  prefetchArtwork(url: string, heroAspect: number): Promise<TBackdropPalette | null>;
  getCachedPalette(url: string): TBackdropPalette | null;
  prefetchVideo(url: string): Promise<string | null>;
  getCachedVideo(url: string): string | null;
};

interface IArtworkBackdrop extends Omit<ViewProps, "children">, TBackdropLook {
  imageUrl?: string | null;
  videoUrl?: string | null;
  fallbackColor?: ColorValue;
  paused?: boolean;
  onPaletteChange?: (palette: TBackdropPalette) => void;
  animatedProps?: Partial<TBackdropLook>;
}

interface INativeArtworkBackdrop
  extends Omit<IArtworkBackdrop, "fallbackColor" | "onPaletteChange"> {
  fallbackColor?: ProcessedColorValue | null;
  onPaletteChange?: (event: TPaletteChangeEvent) => void;
}

type TArtworkBackdropFallback = Omit<IArtworkBackdrop, "onPaletteChange" | "animatedProps">;

export {
  type IArtworkBackdrop,
  type INativeArtworkBackdrop,
  type TArtworkBackdropFallback,
  type TArtworkBackdropModule,
  type TBackdropLook,
  type TBackdropPalette,
  type TPaletteChangeEvent,
};
