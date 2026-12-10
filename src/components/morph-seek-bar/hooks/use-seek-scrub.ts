import {
  MORPH_SEEK_BAR_GLIDE_MS,
  MORPH_SEEK_BAR_JUMP_MS,
  MORPH_SEEK_BAR_JUMP_THRESHOLD,
} from "@/constants/components/morph-seek-bar.const";
import { MOTION_EASE_OUT } from "@/constants/motion.const";
import { SLIDER_GRAB_SPRING, SLIDER_RELEASE_SPRING } from "@/constants/slider.const";
import { clamp01 } from "@/utils/clamp01.util";
import { mix } from "@/utils/mix.util";
import { useEffect, useRef, useState } from "react";
import type { GestureResponderEvent } from "react-native";
import { Easing, useSharedValue, withSpring, withTiming } from "react-native-reanimated";
import type { TSeekGrab, TSeekScrub, TSeekScrubOptions } from "../interface";

const useSeekScrub = ({
  elapsed,
  duration,
  onSeek,
  seek,
  progress,
}: TSeekScrubOptions): TSeekScrub => {
  const played: number = elapsed / duration;
  const value = useSharedValue<number>(played);
  const active = useSharedValue<number>(0);
  const grab = useRef<TSeekGrab | null>(null);
  const [scrubSeconds, setScrubSeconds] = useState<number | null>(null);

  useEffect(() => {
    if (grab.current) return;
    const jump: boolean = Math.abs(played - value.get()) > MORPH_SEEK_BAR_JUMP_THRESHOLD;
    value.set(
      withTiming(played, {
        duration: jump ? MORPH_SEEK_BAR_JUMP_MS : MORPH_SEEK_BAR_GLIDE_MS,
        easing: jump ? MOTION_EASE_OUT : Easing.linear,
      }),
    );
  }, [played, value]);

  const valueAt = (event: GestureResponderEvent) => {
    const start: TSeekGrab | null = grab.current;
    if (!start || start.width === 0) return value.get();
    return clamp01(start.value + (event.nativeEvent.pageX - start.x) / start.width);
  };

  const scrubTo = (next: number) => {
    value.set(next);
    const seconds: number = Math.round(next * duration);
    setScrubSeconds((current) => (current === seconds ? current : seconds));
  };

  const finish = (event: GestureResponderEvent, commit: boolean) => {
    const next: number = valueAt(event);
    grab.current = null;
    setScrubSeconds(null);
    active.set(withSpring(0, SLIDER_RELEASE_SPRING));
    if (commit) onSeek(next * duration);
  };

  return {
    value,
    active,
    shown: scrubSeconds ?? elapsed,
    onGrant: (event) => {
      grab.current = {
        x: event.nativeEvent.pageX,
        value: value.get(),
        width: mix(seek.trackWidth, clamp01(progress.get())),
      };
      active.set(withSpring(1, SLIDER_GRAB_SPRING));
      scrubTo(value.get());
    },
    onMove: (event) => scrubTo(valueAt(event)),
    onRelease: (event) => finish(event, true),
    onTerminate: (event) => finish(event, false),
  };
};

export { useSeekScrub };
