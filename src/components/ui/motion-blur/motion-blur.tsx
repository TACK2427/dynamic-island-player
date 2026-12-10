import { registerComponent } from "@/utils/register-component.util";
import { GaussianBlurView } from "expo-backdrop";
import type { FC } from "react";
import Animated, { useAnimatedProps } from "react-native-reanimated";
import type { IMotionBlur } from "./interface";

const AnimatedGaussianBlurView = Animated.createAnimatedComponent(GaussianBlurView);

const MotionBlurBase: FC<IMotionBlur> = ({ blur, opaque, style, children }) => {
  const animatedProps = useAnimatedProps(() => ({
    blurRadius: Math.round(Math.max(0, blur.get()) * 4) / 4,
  }));
  return (
    <AnimatedGaussianBlurView animatedProps={animatedProps} opaque={opaque} style={style}>
      {children}
    </AnimatedGaussianBlurView>
  );
};

const MotionBlur = registerComponent("MotionBlur", MotionBlurBase);

export { MotionBlur };
