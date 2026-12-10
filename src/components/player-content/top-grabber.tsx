import { PLAYER_CONTENT_TOP_GRABBER_ALPHA } from "@/constants/components/player-content.const";
import { ISLAND_GRABBER_HEIGHT, ISLAND_GRABBER_WIDTH } from "@/constants/island.const";
import { registerComponent } from "@/utils/register-component.util";
import { smoothstep } from "@/utils/smoothstep.util";
import { withAlpha } from "@/utils/with-alpha.util";
import type { FC } from "react";
import { StyleSheet } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import type { ITopGrabber } from "./interface";

const TopGrabberBase: FC<ITopGrabber> = ({ centerX, top, color, progress }) => {
  const grabberStyle = useAnimatedStyle(() => ({
    opacity: smoothstep(0.75, 1, progress.get()),
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.grabber,
        {
          left: centerX - ISLAND_GRABBER_WIDTH / 2,
          top: top - ISLAND_GRABBER_HEIGHT / 2,
          backgroundColor: withAlpha(color, PLAYER_CONTENT_TOP_GRABBER_ALPHA),
        },
        grabberStyle,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  grabber: {
    position: "absolute",
    transformOrigin: [0, 0, 0],
    width: ISLAND_GRABBER_WIDTH,
    height: ISLAND_GRABBER_HEIGHT,
    borderRadius: ISLAND_GRABBER_HEIGHT / 2,
  },
});

const TopGrabber = registerComponent("TopGrabber", TopGrabberBase);

export { TopGrabber };
