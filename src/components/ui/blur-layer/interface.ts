import type { TAnimatedStyle } from "@/hooks/interface";
import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import type { SharedValue } from "react-native-reanimated";

type TPointerEvents = "auto" | "none" | "box-none";

interface IBlurLayer {
  blur: SharedValue<number>;
  opacity: SharedValue<number>;
  style?: StyleProp<ViewStyle>;
  animatedStyle?: TAnimatedStyle;
  pointerEvents?: TPointerEvents;
  children: ReactNode;
}

export { type IBlurLayer, type TPointerEvents };
