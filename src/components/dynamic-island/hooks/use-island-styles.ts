import {
  DYNAMIC_ISLAND_FOLLOW_BLUR,
  DYNAMIC_ISLAND_SHARP_BLUR,
} from "@/constants/components/dynamic-island.const";
import type { TIslandLayout } from "@/constants/interface";
import { ISLAND_FULL_SQUARE_FROM } from "@/constants/island.const";
import { clamp01 } from "@/utils/clamp01.util";
import { smoothstep } from "@/utils/smoothstep.util";
import { useAnimatedStyle } from "react-native-reanimated";
import type { TIslandMotion, TIslandStyles } from "../interface";

const useIslandStyles = (layout: TIslandLayout, motion: TIslandMotion): TIslandStyles => {
  const { expanded: open, centerX, top, screen, fullRadius } = layout;
  const { width, height, lift, stretch, progress, expandedBlur } = motion;

  const islandStyle = useAnimatedStyle(() => {
    const t: number = clamp01(progress.get());
    const fromWidth: number = width.get();
    const fromHeight: number = height.get();
    const nextWidth: number = fromWidth + (screen.width - fromWidth) * t;
    const nextHeight: number = fromHeight + (screen.height - fromHeight) * t + stretch.get();
    const radius: number = Math.min(fromHeight / 2, open.radius);
    return {
      width: nextWidth,
      height: nextHeight,
      left: centerX - nextWidth / 2,
      top: (top + lift.get()) * (1 - t),
      borderRadius:
        (radius + (fullRadius - radius) * t) * (1 - smoothstep(ISLAND_FULL_SQUARE_FROM, 1, t)),
    };
  });

  const expandedLayerStyle = useAnimatedStyle(() => {
    const follow: number = Math.min(1.04, Math.max(0.2, width.get() / open.width));
    const scale: number =
      1 +
      (follow - 1) *
        smoothstep(DYNAMIC_ISLAND_SHARP_BLUR, DYNAMIC_ISLAND_FOLLOW_BLUR, expandedBlur.get());
    return {
      transform: [{ scale: scale + (1 - scale) * clamp01(progress.get()) }],
    };
  });

  return { islandStyle, expandedLayerStyle };
};

export { useIslandStyles };
