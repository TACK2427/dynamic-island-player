import {
  ISLAND_GRABBER_COLOR,
  ISLAND_GRABBER_HEIGHT,
  ISLAND_GRABBER_WIDTH,
} from "@/constants/island.const";
import { registerComponent } from "@/utils/register-component.util";
import { smoothstep } from "@/utils/smoothstep.util";
import type { FC } from "react";
import { StyleSheet } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import type { IIslandGrabber } from "./interface";

const IslandGrabberBase: FC<IIslandGrabber> = ({ centerX, bottom, frame, progress }) => {
  const grabberStyle = useAnimatedStyle(() => ({
    opacity: 1 - smoothstep(0.25, 0.6, progress.get()),
    transform: [{ translateY: frame.get() - bottom - ISLAND_GRABBER_HEIGHT / 2 }],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.grabber, { left: centerX - ISLAND_GRABBER_WIDTH / 2 }, grabberStyle]}
    />
  );
};

const styles = StyleSheet.create({
  grabber: {
    position: "absolute",
    top: 0,
    transformOrigin: [0, 0, 0],
    width: ISLAND_GRABBER_WIDTH,
    height: ISLAND_GRABBER_HEIGHT,
    borderRadius: ISLAND_GRABBER_HEIGHT / 2,
    backgroundColor: ISLAND_GRABBER_COLOR,
  },
});

const IslandGrabber = registerComponent("IslandGrabber", IslandGrabberBase);

export { IslandGrabber };
