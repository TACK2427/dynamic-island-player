import {
  PLAYER_CONTENT_LABEL_NEXT,
  PLAYER_CONTENT_LABEL_PAUSE,
  PLAYER_CONTENT_LABEL_PLAY,
  PLAYER_CONTENT_LABEL_PREVIOUS,
  PLAYER_CONTENT_SIDE_ICON_SIZE,
  PLAYER_CONTENT_SKIP_SPACING_SHARE,
} from "@/constants/components/player-content.const";
import {
  ROUTE_CAPSULE_BOX_WIDTH,
  ROUTE_CAPSULE_HEIGHT,
} from "@/constants/components/route-capsule.const";
import {
  ISLAND_PANEL_PAUSE_SIZE,
  ISLAND_PANEL_SKIP_SPACING,
} from "@/constants/island.const";
import { PALETTE_ISLAND } from "@/constants/palette.const";
import {
  PLAYER_BUTTON_SIZE,
  PLAYER_CONTROL_SLOT,
  PLAYER_CONTROLS_SCALE,
  PLAYER_DOCK_CONTROLS_HEIGHT,
  PLAYER_PADDING,
} from "@/constants/player.const";
import { SLIDER_ROW_HEIGHT } from "@/constants/slider.const";
import { clamp01 } from "@/utils/clamp01.util";
import { mix } from "@/utils/mix.util";
import { registerComponent } from "@/utils/register-component.util";
import { SymbolView } from "expo-symbols";
import type { FC } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useDerivedValue,
} from "react-native-reanimated";
import { RouteCapsule } from "../route-capsule";
import { SkipGlyph, TransportButton } from "../transport-button";
import type { TGlyphTint } from "../ui/morph-symbol";
import { PlayPauseSymbol } from "../ui/morph-symbol";
import { VolumeBar } from "../volume-bar";
import type { IPlayerDock } from "./interface";
import { buttonFrame } from "./utils/button-frame.util";
import { iconFrame } from "./utils/icon-frame.util";

const PlayerDockBase: FC<IPlayerDock> = ({
  player,
  layout,
  centerX,
  frame,
  progress,
  palette,
  colors,
  live,
  extras,
  extrasStyle,
  arrival,
}) => {
  const { isPlaying } = player;
  const { dock } = layout;
  const skipSpacing: number = ISLAND_PANEL_SKIP_SPACING * PLAYER_CONTROLS_SCALE;
  const skipShift: number = centerX * 2 * PLAYER_CONTENT_SKIP_SPACING_SHARE - skipSpacing;
  const ink: TGlyphTint = {
    islandColor: PALETTE_ISLAND.primaryText,
    fullColor: colors.ink,
    progress,
  };

  const dockStyle = useAnimatedStyle(() => {
    const t: number = clamp01(progress.get());
    const scale: number = mix(dock.scale, t);
    const centerY: number = frame.get() - mix(dock.bottom, t);
    return {
      transform: [
        { translateX: centerX * (1 - scale) },
        { translateY: centerY - (PLAYER_DOCK_CONTROLS_HEIGHT / 2) * scale },
        { scale },
      ],
    };
  });

  const backStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: -skipShift * clamp01(progress.get()) }],
  }));

  const forwardStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: skipShift * clamp01(progress.get()) }],
  }));

  const highlightColor = useDerivedValue<string>(() =>
    interpolateColor(
      clamp01(progress.get()),
      [0, 1],
      [PALETTE_ISLAND.pressHighlight, palette.highlight.get()],
    ),
  );

  return (
    <Animated.View
      pointerEvents="box-none"
      style={[styles.origin, { width: dock.width, height: dock.height }, dockStyle]}
    >
      <Animated.View style={[styles.slot, buttonFrame(centerX - skipSpacing), backStyle]}>
        <TransportButton
          label={PLAYER_CONTENT_LABEL_PREVIOUS}
          size={PLAYER_BUTTON_SIZE}
          highlightColor={highlightColor}
          onPress={player.skipBack}
        >
          {(presses) => (
            <SkipGlyph
              direction="backward"
              pressCount={presses}
              size={PLAYER_BUTTON_SIZE}
              tint={ink}
            />
          )}
        </TransportButton>
      </Animated.View>
      <View style={[styles.slot, buttonFrame(centerX)]}>
        <TransportButton
          label={isPlaying ? PLAYER_CONTENT_LABEL_PAUSE : PLAYER_CONTENT_LABEL_PLAY}
          size={PLAYER_BUTTON_SIZE}
          highlightColor={highlightColor}
          onPress={player.togglePlay}
        >
          <PlayPauseSymbol
            playing={isPlaying}
            size={ISLAND_PANEL_PAUSE_SIZE * PLAYER_CONTROLS_SCALE}
            {...ink}
          />
        </TransportButton>
      </View>
      <Animated.View style={[styles.slot, buttonFrame(centerX + skipSpacing), forwardStyle]}>
        <TransportButton
          label={PLAYER_CONTENT_LABEL_NEXT}
          size={PLAYER_BUTTON_SIZE}
          highlightColor={highlightColor}
          onPress={player.skipForward}
        >
          {(presses) => (
            <SkipGlyph
              direction="forward"
              pressCount={presses}
              size={PLAYER_BUTTON_SIZE}
              tint={ink}
            />
          )}
        </TransportButton>
      </Animated.View>

      <Animated.View
        pointerEvents={live ? "auto" : "none"}
        style={[
          styles.absolute,
          {
            top: dock.volumeY - SLIDER_ROW_HEIGHT / 2,
            left: PLAYER_PADDING,
            right: PLAYER_PADDING,
          },
          extrasStyle,
        ]}
      >
        <VolumeBar colors={colors} visible={live} />
      </Animated.View>

      <Animated.View
        pointerEvents="none"
        style={[styles.icon, iconFrame(dock.sideX[0], dock.bottomRowY), extrasStyle]}
      >
        <SymbolView
          name="quote.bubble"
          size={PLAYER_CONTENT_SIDE_ICON_SIZE}
          weight="medium"
          tintColor={colors.sub}
        />
      </Animated.View>
      <Animated.View
        pointerEvents={live ? "box-none" : "none"}
        style={[
          styles.absolute,
          {
            left: centerX - ROUTE_CAPSULE_BOX_WIDTH / 2,
            top: dock.bottomRowY - ROUTE_CAPSULE_HEIGHT / 2,
          },
          extrasStyle,
        ]}
      >
        <RouteCapsule colors={colors} visibility={extras} deviceArrival={arrival} />
      </Animated.View>
      <Animated.View
        pointerEvents="none"
        style={[styles.icon, iconFrame(dock.sideX[1], dock.bottomRowY), extrasStyle]}
      >
        <SymbolView
          name="list.bullet"
          size={PLAYER_CONTENT_SIDE_ICON_SIZE}
          weight="medium"
          tintColor={colors.sub}
        />
      </Animated.View>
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
  absolute: {
    position: "absolute",
  },
  slot: {
    position: "absolute",
    width: PLAYER_BUTTON_SIZE,
    height: PLAYER_BUTTON_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    position: "absolute",
    width: PLAYER_CONTROL_SLOT,
    height: PLAYER_CONTROL_SLOT,
    alignItems: "center",
    justifyContent: "center",
  },
});

const PlayerDock = registerComponent("PlayerDock", PlayerDockBase);

export { PlayerDock };
