import { DYNAMIC_ISLAND_COLLAPSE_LABEL } from "@/constants/components/dynamic-island.const";
import { ISLAND_COMPACT_TOUCH_SLOP, ISLAND_HOST_NAME } from "@/constants/island.const";
import { PALETTE_ISLAND } from "@/constants/palette.const";
import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { Pressable, StyleSheet } from "react-native";
import Animated from "react-native-reanimated";
import { Portal } from "react-native-teleport";
import { CompactContent } from "./compact-content";
import { ExpandedContent } from "./expanded-content";
import { useIslandGesture } from "./hooks/use-island-gesture";
import { useIslandLayout } from "./hooks/use-island-layout";
import { useIslandMotion } from "./hooks/use-island-motion";
import { useIslandStyles } from "./hooks/use-island-styles";
import { useMorphLayout } from "./hooks/use-morph-layout";
import { usePrefetchTracks } from "./hooks/use-prefetch-tracks";
import type { IDynamicIsland } from "./interface";

const DynamicIslandBase: FC<IDynamicIsland> = ({ player }) => {
  const layout = useIslandLayout();
  const { compact, centerX, top, screen } = layout;
  const morph = useMorphLayout(layout);
  const { track, upNext, isPlaying } = player;
  const motion = useIslandMotion(layout);
  const { expanded, expand, collapse } = motion;
  const gesture = useIslandGesture({ motion, morph });
  const { islandStyle, expandedLayerStyle } = useIslandStyles(layout, motion);

  usePrefetchTracks(track, upNext, screen.width / morph.heroHeight);

  return (
    <Portal hostName={ISLAND_HOST_NAME} style={StyleSheet.absoluteFill}>
      {expanded && (
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={collapse}
          accessibilityLabel={DYNAMIC_ISLAND_COLLAPSE_LABEL}
        />
      )}

      <Animated.View
        style={[styles.island, islandStyle]}
        pointerEvents={expanded ? "box-none" : "none"}
      >
        <CompactContent
          track={track}
          playing={isPlaying}
          size={compact}
          blur={motion.compactBlur}
          opacity={motion.compactOpacity}
        />
        <ExpandedContent
          player={player}
          layout={morph}
          screen={screen}
          motion={motion}
          gesture={gesture}
          animatedStyle={expandedLayerStyle}
        />
      </Animated.View>

      {!expanded && (
        <Pressable
          onPressIn={expand}
          accessibilityRole="button"
          accessibilityLabel={`Now playing ${track.title}. Expand`}
          style={[
            styles.hitArea,
            {
              top: Math.max(0, top - ISLAND_COMPACT_TOUCH_SLOP),
              left: centerX - compact.width / 2 - ISLAND_COMPACT_TOUCH_SLOP,
              width: compact.width + ISLAND_COMPACT_TOUCH_SLOP * 2,
              height: compact.height + ISLAND_COMPACT_TOUCH_SLOP * 2,
            },
          ]}
        />
      )}
    </Portal>
  );
};

const styles = StyleSheet.create({
  island: {
    position: "absolute",
    backgroundColor: PALETTE_ISLAND.island,
    borderCurve: "continuous",
    overflow: "hidden",
  },
  hitArea: {
    position: "absolute",
  },
});

const DynamicIsland = registerComponent("DynamicIsland", DynamicIslandBase);

export { DynamicIsland };
