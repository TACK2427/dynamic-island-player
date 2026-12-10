import {
  PLAYER_CONTENT_TITLE_BLUR,
  PLAYER_CONTENT_TITLE_DIM,
  PLAYER_CONTENT_TITLE_SLIDE,
} from "@/constants/components/player-content.const";
import type { TMorphText, TPaletteValues } from "@/constants/interface";
import { PALETTE_ISLAND } from "@/constants/palette.const";
import { clamp01 } from "@/utils/clamp01.util";
import { mix } from "@/utils/mix.util";
import { smoothstep } from "@/utils/smoothstep.util";
import {
  interpolateColor,
  processColor,
  useAnimatedStyle,
  useDerivedValue,
  type SharedValue,
} from "react-native-reanimated";
import type { TTitleMotion } from "../interface";

const useTitleMotion = (
  text: TMorphText,
  progress: SharedValue<number>,
  palette: TPaletteValues,
): TTitleMotion => {
  const textStyle = useAnimatedStyle(() => {
    const t: number = clamp01(progress.get());
    return {
      transform: [
        {
          translateX: mix(
            text.x,
            smoothstep(PLAYER_CONTENT_TITLE_SLIDE[0], PLAYER_CONTENT_TITLE_SLIDE[1], t),
          ),
        },
        { translateY: mix(text.y, t) },
        { scale: mix(text.scale, t) },
      ],
    };
  });

  const titleBlur = useDerivedValue<number>(
    () => PLAYER_CONTENT_TITLE_BLUR * Math.sin(Math.PI * clamp01(progress.get())),
  );

  const titleFadeStyle = useAnimatedStyle(() => ({
    opacity: 1 - PLAYER_CONTENT_TITLE_DIM * Math.sin(Math.PI * clamp01(progress.get())),
  }));

  const titleColor = useAnimatedStyle(() => ({
    color: interpolateColor(
      clamp01(progress.get()),
      [0, 1],
      [PALETTE_ISLAND.primaryText, palette.ink.get()],
    ),
  }));

  const artistColor = useAnimatedStyle(() => ({
    color: interpolateColor(
      clamp01(progress.get()),
      [0, 1],
      [PALETTE_ISLAND.secondaryText, palette.sub.get()],
    ),
  }));

  const titleInk = useDerivedValue(() =>
    processColor(
      interpolateColor(
        clamp01(progress.get()),
        [0, 1],
        [PALETTE_ISLAND.primaryText, palette.ink.get()],
      ),
    ),
  );

  const artistInk = useDerivedValue(() =>
    processColor(
      interpolateColor(
        clamp01(progress.get()),
        [0, 1],
        [PALETTE_ISLAND.secondaryText, palette.sub.get()],
      ),
    ),
  );

  return {
    textStyle,
    titleFadeStyle,
    titleBlur,
    titleColor,
    artistColor,
    titleInk,
    artistInk,
  };
};

export { useTitleMotion };
