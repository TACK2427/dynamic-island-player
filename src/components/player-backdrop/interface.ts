import type { TAnimatedStyle } from "@/hooks/interface";
import type { TBackdropLook, TBackdropPalette } from "@/modules/artwork-backdrop";

type TPaletteHandler = (key: string, palette: TBackdropPalette) => void;

type TBackdropLayer = {
  key: string;
  imageUrl: string | null;
  videoUrl: string | null;
  fallbackColor: string;
  appear: boolean;
};

type TBackdropLayersOptions = Omit<TBackdropLayer, "key" | "appear"> & {
  artworkKey: string;
};

type TBackdropLayers = {
  layers: TBackdropLayer[];
  dropBeneath: (key: string) => void;
};

type TLayerRevealOptions = {
  layerKey: string;
  imageUrl: string | null;
  appear: boolean;
  onPalette: TPaletteHandler;
  onShown: (key: string) => void;
};

type TLayerReveal = {
  style: TAnimatedStyle;
  reveal: () => void;
};

interface IBackdropLayer extends Omit<TBackdropLayer, "key"> {
  layerKey: string;
  width: number;
  height: number;
  paused: boolean;
  look: Partial<TBackdropLook>;
  onPalette: TPaletteHandler;
  onShown: (key: string) => void;
}

interface IPlayerBackdrop {
  artworkKey: string;
  imageUrl: string | null;
  videoUrl: string | null;
  width: number;
  height: number;
  paused: boolean;
  look: Partial<TBackdropLook>;
  fallbackColor: string;
  onPalette: TPaletteHandler;
}

export {
  type IBackdropLayer,
  type IPlayerBackdrop,
  type TBackdropLayer,
  type TBackdropLayers,
  type TBackdropLayersOptions,
  type TLayerReveal,
  type TLayerRevealOptions,
  type TPaletteHandler,
};
