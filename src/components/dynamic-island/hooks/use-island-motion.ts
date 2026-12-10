import {
  DYNAMIC_ISLAND_COLLAPSE_LIFT,
  DYNAMIC_ISLAND_COLLAPSE_SPRING,
  DYNAMIC_ISLAND_COMPACT_FADE_OUT_MS,
  DYNAMIC_ISLAND_CONTENT_BLUR,
  DYNAMIC_ISLAND_EXPAND_SPRING,
  DYNAMIC_ISLAND_EXPANDED_FADE_IN_MS,
  DYNAMIC_ISLAND_EXPANDED_SHARPEN_MS,
} from "@/constants/components/dynamic-island.const";
import type { TIslandLayout } from "@/constants/interface";
import { MOTION_EASE_IN_OUT, MOTION_EASE_OUT } from "@/constants/motion.const";
import { useState } from "react";
import {
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import type { TIslandMotion } from "../interface";
import { stopAnimations } from "../utils/stop-animations.util";

const useIslandMotion = ({ compact, expanded: open }: TIslandLayout): TIslandMotion => {
  const [expanded, setExpanded] = useState<boolean>(false);
  const [live, setLive] = useState<boolean>(false);

  const width = useSharedValue<number>(compact.width);
  const height = useSharedValue<number>(compact.height);
  const lift = useSharedValue<number>(0);
  const compactOpacity = useSharedValue<number>(1);
  const compactBlur = useSharedValue<number>(0);
  const expandedOpacity = useSharedValue<number>(0);
  const expandedBlur = useSharedValue<number>(DYNAMIC_ISLAND_CONTENT_BLUR);
  const progress = useSharedValue<number>(0);
  const stretch = useSharedValue<number>(0);

  const values = [
    width,
    height,
    lift,
    compactOpacity,
    compactBlur,
    expandedOpacity,
    expandedBlur,
    progress,
    stretch,
  ];

  const expand = () => {
    if (expanded) return;
    setExpanded(true);
    stopAnimations(values);

    width.set(withSpring(open.width, DYNAMIC_ISLAND_EXPAND_SPRING));
    height.set(withSpring(open.height, DYNAMIC_ISLAND_EXPAND_SPRING));
    lift.set(withTiming(0, { duration: 120 }));

    compactOpacity.set(withTiming(0, { duration: DYNAMIC_ISLAND_COMPACT_FADE_OUT_MS }));
    compactBlur.set(
      withTiming(DYNAMIC_ISLAND_CONTENT_BLUR * 0.6, {
        duration: DYNAMIC_ISLAND_COMPACT_FADE_OUT_MS,
        easing: MOTION_EASE_OUT,
      }),
    );

    expandedOpacity.set(withTiming(1, { duration: DYNAMIC_ISLAND_EXPANDED_FADE_IN_MS }));
    expandedBlur.set(DYNAMIC_ISLAND_CONTENT_BLUR);
    expandedBlur.set(
      withTiming(0, { duration: DYNAMIC_ISLAND_EXPANDED_SHARPEN_MS, easing: MOTION_EASE_IN_OUT }),
    );
  };

  const collapse = () => {
    if (!expanded) return;
    setExpanded(false);
    stopAnimations(values);
    setLive(false);

    progress.set(withSpring(0, DYNAMIC_ISLAND_COLLAPSE_SPRING));
    stretch.set(withSpring(0, DYNAMIC_ISLAND_COLLAPSE_SPRING));
    width.set(withSpring(compact.width, DYNAMIC_ISLAND_COLLAPSE_SPRING));
    height.set(withSpring(compact.height, DYNAMIC_ISLAND_COLLAPSE_SPRING));
    lift.set(
      withSequence(
        withTiming(DYNAMIC_ISLAND_COLLAPSE_LIFT, { duration: 280, easing: MOTION_EASE_OUT }),
        withTiming(0, { duration: 300, easing: MOTION_EASE_IN_OUT }),
      ),
    );

    expandedOpacity.set(withTiming(0, { duration: 160 }));
    expandedBlur.set(
      withTiming(DYNAMIC_ISLAND_CONTENT_BLUR, { duration: 200, easing: MOTION_EASE_OUT }),
    );

    compactOpacity.set(withDelay(150, withTiming(1, { duration: 220 })));
    compactBlur.set(withDelay(150, withTiming(0, { duration: 260, easing: MOTION_EASE_OUT })));
  };

  return {
    expanded,
    live,
    setLive,
    expand,
    collapse,
    width,
    height,
    lift,
    compactOpacity,
    compactBlur,
    expandedOpacity,
    expandedBlur,
    progress,
    stretch,
  };
};

export { useIslandMotion };
