import {
  PLAYER_CONTENT_PAUSE_OPACITY,
  PLAYER_CONTENT_PAUSE_SCALE,
  PLAYER_CONTENT_PAUSE_SPRING,
} from "@/constants/components/player-content.const";
import { ISLAND_FULL_SQUARE_FROM } from "@/constants/island.const";
import { PLAYER_HERO_TOP_SCRIM } from "@/constants/player.const";
import { clamp01 } from "@/utils/clamp01.util";
import { mix } from "@/utils/mix.util";
import { smoothstep } from "@/utils/smoothstep.util";
import { useEffect } from "react";
import {
  useAnimatedProps,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import type { TCoverFrame, TCoverWindowMotion, TCoverWindowOptions } from "../interface";
import { useCoverHandoff } from "./use-cover-handoff";

const useCoverWindow = ({
  width,
  height,
  layout,
  progress,
  isPlaying,
}: TCoverWindowOptions): TCoverWindowMotion => {
  const { cover } = layout;
  const paused = useSharedValue<number>(isPlaying ? 0 : 1);
  const alive = useCoverHandoff(progress);

  useEffect(() => {
    paused.set(withSpring(isPlaying ? 0 : 1, PLAYER_CONTENT_PAUSE_SPRING));
  }, [isPlaying, paused]);

  const coverFrame = useDerivedValue<TCoverFrame>(() => {
    const t: number = clamp01(progress.get());
    const scale: number = mix({ island: cover.size / width, full: 1 }, t);
    const sink: number = 1 - (1 - PLAYER_CONTENT_PAUSE_SCALE) * paused.get() * (1 - t);
    const inset: number = (width * scale * (1 - sink)) / 2;
    return {
      x: mix({ island: cover.x, full: 0 }, t) + inset,
      y: mix({ island: cover.y, full: 0 }, t) + inset,
      scale: scale * sink,
      clip: mix({ island: width, full: height }, smoothstep(0.3, 1, t)),
      radius: (mix(cover.radius, t) * (1 - smoothstep(ISLAND_FULL_SQUARE_FROM, 1, t))) / scale,
    };
  });

  const coverRadius = useDerivedValue<number>(() => coverFrame.get().radius);

  const windowStyle = useAnimatedStyle(() => {
    const { x, y, scale } = coverFrame.get();
    const dim: number =
      (1 - PLAYER_CONTENT_PAUSE_OPACITY) * paused.get() * (1 - clamp01(progress.get()));
    return {
      opacity: Math.min(1, Math.max(0, 1 - dim)),
      transform: [{ translateX: x }, { translateY: y }, { scale }],
    };
  });

  const clipStyle = useAnimatedStyle(() => {
    const { clip, radius } = coverFrame.get();
    return { height: clip, borderRadius: radius };
  });

  const liveCoverStyle = useAnimatedStyle(() => ({
    opacity: progress.get() > 0.001 || alive.get() > 0.001 ? 1 : 0,
  }));

  const stillCoverStyle = useAnimatedStyle(() => ({
    opacity: 1 - alive.get(),
  }));

  const look = useAnimatedProps(() => {
    const melt: number = smoothstep(0.05, 0.75, clamp01(progress.get()));
    return {
      fadeStart: mix(cover.fadeStart, melt),
      topScrim: PLAYER_HERO_TOP_SCRIM * melt,
    };
  });

  return { coverRadius, windowStyle, clipStyle, liveCoverStyle, stillCoverStyle, look };
};

export { useCoverWindow };
