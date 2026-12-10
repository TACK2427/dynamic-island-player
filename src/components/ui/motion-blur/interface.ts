import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import type { DerivedValue } from "react-native-reanimated";

interface IMotionBlur {
  blur: DerivedValue<number>;
  opaque?: boolean;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}

export { type IMotionBlur };
