import { registerComponent } from "@/utils/register-component.util";
import { GaussianBlurView } from "expo-backdrop";
import type { FC } from "react";
import { StyleSheet } from "react-native";
import Animated, { useAnimatedProps, useAnimatedStyle } from "react-native-reanimated";
import type { IBlurLayer } from "./interface";

const AnimatedGaussianBlurView = Animated.createAnimatedComponent(GaussianBlurView);

const BlurLayerBase: FC<IBlurLayer> = ({
  blur,
  opacity,
  style,
  animatedStyle,
  pointerEvents,
  children,
}) => {
  const blurProps = useAnimatedProps(() => ({
    blurRadius: Math.round(Math.max(0, blur.get()) * 4) / 4,
  }));
  const fade = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  return (
    <Animated.View pointerEvents={pointerEvents} style={[style, fade, animatedStyle]}>
      <AnimatedGaussianBlurView animatedProps={blurProps} style={styles.fill}>
        {children}
      </AnimatedGaussianBlurView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});

const BlurLayer = registerComponent("BlurLayer", BlurLayerBase);

export { BlurLayer };
