import { requireNativeView, requireOptionalNativeModule } from "expo";
import type { ComponentType } from "react";
import { View } from "react-native";
import Animated from "react-native-reanimated";
import {
  FADE_MASK_MODULE_NAME,
  FADE_MASK_VIEW_NAME,
} from "./constants/fade-mask.const";
import type { IFadeMask } from "./interface";

const isFadeMaskSupported: boolean =
  requireOptionalNativeModule(FADE_MASK_MODULE_NAME) != null;
const FadeMask: ComponentType<IFadeMask> = isFadeMaskSupported
  ? requireNativeView<IFadeMask>(FADE_MASK_MODULE_NAME, FADE_MASK_VIEW_NAME)
  : (View as ComponentType<IFadeMask>);

const AnimatedFadeMask = Animated.createAnimatedComponent(FadeMask);

export { AnimatedFadeMask, FadeMask, isFadeMaskSupported };
