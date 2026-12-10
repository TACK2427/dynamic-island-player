import type { ViewProps } from "react-native";

interface IFadeMask extends ViewProps {
  fadeLeft?: number;
  fadeRight?: number;
  fadeTop?: number;
  fadeBottom?: number;
}

export { type IFadeMask };
