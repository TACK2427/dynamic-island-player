import { ROUTE_CAPSULE_HOMEPOD_SIZE, ROUTE_CAPSULE_WIDTH } from "@/constants/components/route-capsule.const";
import { ISLAND_PANEL_ROUTE_SIZE } from "@/constants/island.const";
import { PALETTE_ISLAND } from "@/constants/palette.const";
import { PLAYER_CONTROL_SLOT, PLAYER_DOCK_CONTROLS_HEIGHT } from "@/constants/player.const";
import { clamp01 } from "@/utils/clamp01.util";
import { mix } from "@/utils/mix.util";
import { registerComponent } from "@/utils/register-component.util";
import { smoothstep } from "@/utils/smoothstep.util";
import type { FC } from "react";
import { StyleSheet } from "react-native";
import Animated, { useAnimatedStyle, useDerivedValue } from "react-native-reanimated";
import { MorphSymbol } from "../ui/morph-symbol";
import { MotionBlur } from "../ui/motion-blur";
import type { ISideFlight } from "./interface";
import { pointOnControls } from "./utils/point-on-controls.util";

const RouteFlightBase: FC<ISideFlight> = ({
  layout,
  centerX,
  frame,
  progress,
  flight,
  colors,
}) => {
  const { dock, route } = layout;
  const { arrival, flightBlur, flightTint } = flight;

  const glyphSwap = useDerivedValue<number>(() => smoothstep(0.35, 0.65, flight.flight.get()));

  const glyphSize = useDerivedValue<number>(() => {
    const scale: number = mix(dock.scale, clamp01(progress.get()));
    return (
      ISLAND_PANEL_ROUTE_SIZE +
      (ROUTE_CAPSULE_HOMEPOD_SIZE * scale - ISLAND_PANEL_ROUTE_SIZE) * flight.flight.get()
    );
  });

  const flightStyle = useAnimatedStyle(() => {
    const t: number = clamp01(progress.get());
    const q: number = flight.flight.get();
    const from = pointOnControls(route.x, centerX, t, frame.get(), dock);
    const scale: number = mix(dock.scale, t);
    const dockTop: number =
      frame.get() - mix(dock.bottom, t) - (PLAYER_DOCK_CONTROLS_HEIGHT / 2) * scale;
    const toX: number = centerX - (ROUTE_CAPSULE_WIDTH / 4) * scale;
    const toY: number = dockTop + dock.bottomRowY * scale;
    return {
      opacity: 1 - arrival.get(),
      transform: [
        { translateX: from.x + (toX - from.x) * q - PLAYER_CONTROL_SLOT / 2 },
        { translateY: from.y + (toY - from.y) * q - PLAYER_CONTROL_SLOT / 2 },
      ],
    };
  });

  const headphonesStyle = useAnimatedStyle(() => ({
    opacity: 1 - glyphSwap.get(),
    transform: [{ scale: glyphSize.get() / ISLAND_PANEL_ROUTE_SIZE }],
  }));

  const homepodStyle = useAnimatedStyle(() => ({
    opacity: glyphSwap.get(),
    transform: [{ scale: glyphSize.get() / ROUTE_CAPSULE_HOMEPOD_SIZE }],
  }));

  return (
    <Animated.View pointerEvents="none" style={[styles.origin, styles.icon, flightStyle]}>
      <MotionBlur blur={flightBlur} style={styles.icon}>
        <Animated.View style={[styles.icon, styles.scaleFromCenter, headphonesStyle]}>
          <MorphSymbol
            name="airpods.max"
            size={ISLAND_PANEL_ROUTE_SIZE}
            islandColor={PALETTE_ISLAND.muted}
            fullColor={colors.sub}
            progress={flightTint}
          />
        </Animated.View>
        <Animated.View style={[styles.icon, styles.scaleFromCenter, homepodStyle]}>
          <MorphSymbol
            name="homepod.mini.fill"
            size={ROUTE_CAPSULE_HOMEPOD_SIZE}
            islandColor={PALETTE_ISLAND.muted}
            fullColor={colors.sub}
            progress={flightTint}
          />
        </Animated.View>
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

const RouteFlight = registerComponent("RouteFlight", RouteFlightBase);

export { RouteFlight };
