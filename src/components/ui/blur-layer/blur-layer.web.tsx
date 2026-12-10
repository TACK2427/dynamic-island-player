import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import type { IBlurLayer } from "./interface";

const BlurLayerBase: FC<IBlurLayer> = ({
  blur,
  opacity,
  style,
  animatedStyle,
  pointerEvents,
  children,
}) => {
  const fade = useAnimatedStyle(() => ({
    opacity: opacity.get(),
    filter: `blur(${Math.max(0, blur.get())}px)`,
  }));

  return (
    <Animated.View pointerEvents={pointerEvents} style={[style, fade, animatedStyle]}>
      {children}
    </Animated.View>
  );
};

const BlurLayer = registerComponent("BlurLayer", BlurLayerBase);

export { BlurLayer };
