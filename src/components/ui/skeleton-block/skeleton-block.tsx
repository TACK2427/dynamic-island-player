import {
  HOME_SKELETON_FILL,
  HOME_SKELETON_OPACITY_MAX,
  HOME_SKELETON_OPACITY_MIN,
  HOME_SKELETON_PULSE_STAGGER,
} from "@/constants/components/home-skeleton.const";
import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { StyleSheet } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import type { ISkeletonBlock } from "./interface";

const SkeletonBlockBase: FC<ISkeletonBlock> = ({
  clock,
  order,
  width,
  height,
  radius = 8,
  style,
}) => {
  const pulse = useAnimatedStyle(() => {
    const phase: number = clock.get() - order * HOME_SKELETON_PULSE_STAGGER;
    const wave: number = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
    return {
      opacity:
        HOME_SKELETON_OPACITY_MAX -
        (HOME_SKELETON_OPACITY_MAX - HOME_SKELETON_OPACITY_MIN) * wave,
    };
  });

  return (
    <Animated.View
      style={[styles.block, { width, height, borderRadius: radius }, style, pulse]}
    />
  );
};

const styles = StyleSheet.create({
  block: {
    backgroundColor: HOME_SKELETON_FILL,
    borderCurve: "continuous",
  },
});

const SkeletonBlock = registerComponent("SkeletonBlock", SkeletonBlockBase);

export { SkeletonBlock };
