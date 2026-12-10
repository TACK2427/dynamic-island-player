import type { TAnimatedStyle } from "@/hooks/interface";
import type { TSymbolWeight } from "@/modules/media-controls";
import type { Dispatch, SetStateAction } from "react";
import type { StyleProp, TextStyle, ViewStyle } from "react-native";
import type { DerivedValue } from "react-native-reanimated";

type TMarqueeRoll = {
  fontSize: number;
  weight: TSymbolWeight;
  color: DerivedValue<number>;
};

type TFadeProps = {
  fadeLeft: number;
  fadeRight: number;
};

type TMarquee = {
  overflows: boolean;
  travel: number;
  gap: number;
  fadeWidth: number;
  textWidth: number;
  setBoxWidth: Dispatch<SetStateAction<number>>;
  setTextWidth: Dispatch<SetStateAction<number>>;
  scroll: TAnimatedStyle;
  fades: Partial<TFadeProps>;
};

interface IMarqueeText {
  children: string;
  style?: StyleProp<TextStyle>;
  colorStyle?: TAnimatedStyle;
  scale?: number;
  roll?: TMarqueeRoll;
}

interface IMarqueeRollCopy {
  text: string;
  roll: TMarqueeRoll;
  lineHeight: number;
  style: StyleProp<ViewStyle>;
}

export { type IMarqueeRollCopy, type IMarqueeText, type TFadeProps, type TMarquee, type TMarqueeRoll };
