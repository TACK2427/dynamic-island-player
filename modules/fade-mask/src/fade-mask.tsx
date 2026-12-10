import type { ComponentType } from "react";
import { View } from "react-native";
import Animated from "react-native-reanimated";
import type { IFadeMask } from "./interface";

const isFadeMaskSupported = false;
const FadeMask: ComponentType<IFadeMask> = View as ComponentType<IFadeMask>;
const AnimatedFadeMask = Animated.createAnimatedComponent(FadeMask);

export { AnimatedFadeMask, FadeMask, isFadeMaskSupported };
