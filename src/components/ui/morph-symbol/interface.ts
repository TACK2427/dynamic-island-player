import type { TSymbolWeight } from "@/modules/media-controls";
import type { SFSymbol } from "expo-symbols";
import type { StyleProp, ViewStyle } from "react-native";
import type { DerivedValue, SharedValue } from "react-native-reanimated";

type TGlyphTint = {
  islandColor: string;
  fullColor: string;
  progress: SharedValue<number> | DerivedValue<number>;
};

interface IMorphSymbol extends TGlyphTint {
  name: SFSymbol;
  size: number;
  weight?: TSymbolWeight;
  style?: StyleProp<ViewStyle>;
}

interface IPlayPauseSymbol extends TGlyphTint {
  playing: boolean;
  size: number;
  weight?: TSymbolWeight;
}

export { type IMorphSymbol, type IPlayPauseSymbol, type TGlyphTint };
