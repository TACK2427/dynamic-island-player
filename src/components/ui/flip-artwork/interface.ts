import type { DerivedValue, SharedValue } from "react-native-reanimated";
import type { TArtworkSource } from "../artwork";

type TFlipArt = {
  id: string;
  color?: string;
  source?: TArtworkSource;
};

type TFlipFaces = [TFlipArt, TFlipArt];

type TFlip = {
  faces: TFlipFaces;
  angle: SharedValue<number>;
  blur: DerivedValue<number>;
};

interface IFlipArtwork extends TFlipArt {
  size: number;
  radius: number;
  animatedRadius?: DerivedValue<number>;
}

interface IFlipFace {
  art: TFlipArt;
  offset: number;
  angle: SharedValue<number>;
  blur: DerivedValue<number>;
  size: number;
  radius: number;
  animatedRadius?: DerivedValue<number>;
}

export { type IFlipArtwork, type IFlipFace, type TFlip, type TFlipArt, type TFlipFaces };
