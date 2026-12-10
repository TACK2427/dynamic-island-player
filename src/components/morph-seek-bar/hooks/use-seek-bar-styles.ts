import { MORPH_SEEK_BAR_TIME_BOX } from "@/constants/components/morph-seek-bar.const";
import { PALETTE_ISLAND } from "@/constants/palette.const";
import {
  SLIDER_GROW,
  SLIDER_ROW_HEIGHT,
  SLIDER_TRACK_HEIGHT,
  SLIDER_WIDEN,
} from "@/constants/slider.const";
import { clamp01 } from "@/utils/clamp01.util";
import { mix } from "@/utils/mix.util";
import { interpolate, interpolateColor, useAnimatedStyle } from "react-native-reanimated";
import type { TSeekBarStyles, TSeekBarStylesOptions } from "../interface";

const useSeekBarStyles = ({
  seek,
  progress,
  frame,
  palette,
  value,
  active,
}: TSeekBarStylesOptions): TSeekBarStyles => {
  const rowStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY:
          frame.get() - mix(seek.bottom, clamp01(progress.get())) - SLIDER_ROW_HEIGHT / 2,
      },
    ],
  }));

  const barStyle = useAnimatedStyle(() => {
    const t: number = clamp01(progress.get());
    const widen: number = SLIDER_WIDEN * active.get() * t;
    return {
      left: mix(seek.trackX, t) - widen,
      width: mix(seek.trackWidth, t) + widen * 2,
    };
  });

  const trackStyle = useAnimatedStyle(() => {
    const t: number = clamp01(progress.get());
    const grabbed: number = active.get();
    const height: number = interpolate(
      grabbed,
      [0, 1],
      [SLIDER_TRACK_HEIGHT, SLIDER_TRACK_HEIGHT * SLIDER_GROW],
    );
    const rest: string = interpolateColor(
      t,
      [0, 1],
      [PALETTE_ISLAND.progressTrack, palette.track.get()],
    );
    const held: string = interpolateColor(
      t,
      [0, 1],
      [PALETTE_ISLAND.progressTrackActive, palette.track.get()],
    );
    return {
      height,
      borderRadius: height / 2,
      backgroundColor: interpolateColor(grabbed, [0, 1], [rest, held]),
    };
  });

  const fillStyle = useAnimatedStyle(() => {
    const t: number = clamp01(progress.get());
    const rest: string = interpolateColor(
      t,
      [0, 1],
      [PALETTE_ISLAND.progressFill, palette.sub.get()],
    );
    const held: string = interpolateColor(
      t,
      [0, 1],
      [PALETTE_ISLAND.progressFillActive, palette.ink.get()],
    );
    return {
      width: `${clamp01(value.get()) * 100}%`,
      backgroundColor: interpolateColor(active.get(), [0, 1], [rest, held]),
    };
  });

  const timeColor = useAnimatedStyle(() => {
    const t: number = clamp01(progress.get());
    const rest: string = interpolateColor(
      t,
      [0, 1],
      [PALETTE_ISLAND.timeText, palette.faint.get()],
    );
    const held: string = interpolateColor(
      t,
      [0, 1],
      [PALETTE_ISLAND.timeTextActive, palette.ink.get()],
    );
    return { color: interpolateColor(active.get(), [0, 1], [rest, held]) };
  });

  const leftTimeStyle = useAnimatedStyle(() => {
    const t: number = clamp01(progress.get());
    return {
      transform: [
        { translateX: mix(seek.leftX, t) },
        { translateY: mix(seek.timesDy, t) },
        { scale: mix(seek.timeScale, t) },
      ],
    };
  });

  const rightTimeStyle = useAnimatedStyle(() => {
    const t: number = clamp01(progress.get());
    return {
      transform: [
        { translateX: mix(seek.rightX, t) - MORPH_SEEK_BAR_TIME_BOX },
        { translateY: mix(seek.timesDy, t) },
        { scale: mix(seek.timeScale, t) },
      ],
    };
  });

  return {
    rowStyle,
    barStyle,
    trackStyle,
    fillStyle,
    timeColor,
    leftTimeStyle,
    rightTimeStyle,
  };
};

export { useSeekBarStyles };
