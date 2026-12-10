import {
  processColor,
  type ColorValue,
  type ProcessedColorValue,
} from "react-native";

const processTint = <T extends ColorValue>(
  value: T | undefined,
): ProcessedColorValue | null | undefined =>
  value == null ? undefined : processColor(value);

export { processTint };
