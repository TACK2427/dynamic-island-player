import type { TPlayerColors } from "@/constants/interface";
import type { SFSymbol } from "expo-symbols";
import type { DerivedValue } from "react-native-reanimated";

interface IGlassDisc {
  icon: SFSymbol;
  label: string;
  size: number;
  colors: TPlayerColors;
  visibility: DerivedValue<number>;
  glyphOpacity?: DerivedValue<number>;
  onPress?: () => void;
}

export { type IGlassDisc };
