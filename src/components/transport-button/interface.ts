import type { ReactNode } from "react";
import type { DerivedValue, SharedValue } from "react-native-reanimated";
import type { TGlyphTint } from "../ui/morph-symbol";

type TSkipDirection = "forward" | "backward";

type TTriangleRole = "leaving" | "advancing" | "arriving";

type THighlightFrame = {
  width: number;
  height: number;
  left: number;
  top: number;
  borderRadius: number;
};

interface ITransportButton {
  label: string;
  size?: number;
  highlightColor?: DerivedValue<string>;
  onPress: () => void;
  children: ReactNode | ((pressCount: number) => ReactNode);
}

interface ISkipGlyph {
  direction: TSkipDirection;
  pressCount: number;
  size?: number;
  tint: TGlyphTint;
}

interface ISkipTriangle {
  progress: SharedValue<number>;
  role: TTriangleRole;
  size: number;
  tint: TGlyphTint;
}

export {
  type ISkipGlyph,
  type ISkipTriangle,
  type ITransportButton,
  type THighlightFrame,
  type TSkipDirection,
  type TTriangleRole,
};
