import type { DimensionValue, StyleProp, ViewStyle } from "react-native";
import type { SharedValue } from "react-native-reanimated";

interface ISkeletonBlock {
  clock: SharedValue<number>;
  order: number;
  width?: DimensionValue;
  height?: DimensionValue;
  radius?: number;
  style?: StyleProp<ViewStyle>;
}

export { type ISkeletonBlock };
