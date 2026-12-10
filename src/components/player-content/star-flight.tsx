import {
  PLAYER_CONTENT_LABEL_FAVORITE,
  PLAYER_CONTENT_LABEL_UNFAVORITE,
} from "@/constants/components/player-content.const";
import { GLASS_DISC_GLYPH_SHARE } from "@/constants/components/glass-disc.const";
import { ISLAND_PANEL_STAR_SIZE } from "@/constants/island.const";
import { PALETTE_ISLAND } from "@/constants/palette.const";
import { PLAYER_CONTROL_SLOT } from "@/constants/player.const";
import { clamp01 } from "@/utils/clamp01.util";
import { mix } from "@/utils/mix.util";
import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { Pressable, StyleSheet } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import { MorphSymbol } from "../ui/morph-symbol";
import { MotionBlur } from "../ui/motion-blur";
import type { IStarFlight } from "./interface";
import { pointOnControls } from "./utils/point-on-controls.util";

const StarFlightBase: FC<IStarFlight> = ({
  layout,
  centerX,
  frame,
  progress,
  flight,
  colors,
  live,
  favorite,
  onFavorite,
}) => {
  const { dock, star, text, actions } = layout;
  const { arrival, flightBlur, flightTint } = flight;

  const flightStyle = useAnimatedStyle(() => {
    const t: number = clamp01(progress.get());
    const q: number = flight.flight.get();
    const from = pointOnControls(star.x, centerX, t, frame.get(), dock);
    const toX: number = actions.x[0];
    const toY: number = mix(text.y, t) + (text.height * mix(text.scale, t)) / 2;
    const size: number =
      ISLAND_PANEL_STAR_SIZE +
      (actions.size * GLASS_DISC_GLYPH_SHARE - ISLAND_PANEL_STAR_SIZE) * q;
    return {
      opacity: 1 - arrival.get(),
      transform: [
        { translateX: from.x + (toX - from.x) * q - PLAYER_CONTROL_SLOT / 2 },
        { translateY: from.y + (toY - from.y) * q - PLAYER_CONTROL_SLOT / 2 },
        { scale: size / ISLAND_PANEL_STAR_SIZE },
      ],
    };
  });

  return (
    <Animated.View
      pointerEvents={live ? "none" : "box-none"}
      style={[styles.origin, styles.icon, styles.scaleFromCenter, flightStyle]}
    >
      <MotionBlur blur={flightBlur} style={styles.icon}>
        <Pressable
          style={styles.icon}
          onPress={onFavorite}
          accessibilityRole="button"
          accessibilityLabel={favorite ? PLAYER_CONTENT_LABEL_UNFAVORITE : PLAYER_CONTENT_LABEL_FAVORITE}
        >
          <MorphSymbol
            name={favorite ? "star.fill" : "star"}
            size={ISLAND_PANEL_STAR_SIZE}
            weight="medium"
            islandColor={PALETTE_ISLAND.muted}
            fullColor={colors.ink}
            progress={flightTint}
          />
        </Pressable>
      </MotionBlur>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  origin: {
    position: "absolute",
    left: 0,
    top: 0,
    transformOrigin: [0, 0, 0],
  },
  icon: {
    position: "absolute",
    width: PLAYER_CONTROL_SLOT,
    height: PLAYER_CONTROL_SLOT,
    alignItems: "center",
    justifyContent: "center",
  },
  scaleFromCenter: {
    transformOrigin: "center",
  },
});

const StarFlight = registerComponent("StarFlight", StarFlightBase);

export { StarFlight };
