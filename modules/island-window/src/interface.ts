import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";

interface IIslandWindow {
  style?: StyleProp<ViewStyle>;
  statusBarHidden?: boolean;
  children?: ReactNode;
}

export { type IIslandWindow };
