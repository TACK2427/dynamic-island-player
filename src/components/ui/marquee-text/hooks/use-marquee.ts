import {
  MARQUEE_TEXT_FADE,
  MARQUEE_TEXT_GAP,
  MARQUEE_TEXT_PAUSE_MS,
  MARQUEE_TEXT_SPEED,
} from "@/constants/components/marquee-text.const";
import { useEffect, useState } from "react";
import {
  cancelAnimation,
  Easing,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import type { TFadeProps, TMarquee } from "../interface";

const useMarquee = (text: string, scale: number): TMarquee => {
  const fadeWidth: number = MARQUEE_TEXT_FADE / scale;
  const gap: number = MARQUEE_TEXT_GAP / scale;
  const speed: number = MARQUEE_TEXT_SPEED / scale;

  const [boxWidth, setBoxWidth] = useState<number>(0);
  const [textWidth, setTextWidth] = useState<number>(0);
  const offset = useSharedValue<number>(0);

  const overflows: boolean = boxWidth > 0 && textWidth > boxWidth;
  const travel: number = textWidth + gap;

  useEffect(() => {
    cancelAnimation(offset);
    offset.set(0);
    if (!overflows) return;
    offset.set(
      withRepeat(
        withSequence(
          withDelay(
            MARQUEE_TEXT_PAUSE_MS,
            withTiming(-travel, {
              duration: (travel / speed) * 1000,
              easing: Easing.linear,
            }),
          ),
          withTiming(0, { duration: 0 }),
        ),
        -1,
      ),
    );
    return () => cancelAnimation(offset);
  }, [overflows, travel, text, offset, speed]);

  const scroll = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.get() }],
  }));

  const fades = useAnimatedProps<TFadeProps>(() => ({
    fadeLeft: overflows ? Math.min(fadeWidth, -offset.get()) : 0,
    fadeRight: overflows ? fadeWidth : 0,
  }));

  return {
    overflows,
    travel,
    gap,
    fadeWidth,
    textWidth,
    setBoxWidth,
    setTextWidth,
    scroll,
    fades,
  };
};

export { useMarquee };
