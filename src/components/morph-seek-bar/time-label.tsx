import { MORPH_SEEK_BAR_TIME_BOX } from "@/constants/components/morph-seek-bar.const";
import { PALETTE_ISLAND } from "@/constants/palette.const";
import { PLAYER_TIME_SIZE } from "@/constants/player.const";
import { SLIDER_ROW_HEIGHT } from "@/constants/slider.const";
import { AnimatedNumericText, numericTextColors } from "@/modules/media-controls";
import { clamp01 } from "@/utils/clamp01.util";
import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { StyleSheet } from "react-native";
import Animated, { useAnimatedProps } from "react-native-reanimated";
import type { ITimeLabel } from "./interface";

const TimeLabelBase: FC<ITimeLabel> = ({
  text,
  align,
  countsDown,
  colors,
  progress,
  active,
  fallbackStyle,
}) => {
  const animatedProps = useAnimatedProps(() => ({
    mix: clamp01(progress.get()),
    active: clamp01(active.get()),
  }));

  if (!AnimatedNumericText) {
    return (
      <Animated.Text style={[styles.text, { textAlign: align }, fallbackStyle]}>
        {text}
      </Animated.Text>
    );
  }

  return (
    <AnimatedNumericText
      text={text}
      fontSize={PLAYER_TIME_SIZE}
      weight="semibold"
      align={align}
      countsDown={countsDown}
      {...numericTextColors({
        islandColor: PALETTE_ISLAND.timeText,
        fullColor: colors.faint,
        islandActiveColor: PALETTE_ISLAND.timeTextActive,
        fullActiveColor: colors.ink,
      })}
      animatedProps={animatedProps}
      style={styles.box}
    />
  );
};

const styles = StyleSheet.create({
  box: {
    position: "absolute",
    left: 0,
    top: 0,
    width: MORPH_SEEK_BAR_TIME_BOX,
    height: SLIDER_ROW_HEIGHT,
  },
  text: {
    width: MORPH_SEEK_BAR_TIME_BOX,
    height: SLIDER_ROW_HEIGHT,
    lineHeight: SLIDER_ROW_HEIGHT,
    fontSize: PLAYER_TIME_SIZE,
    fontWeight: "600",
    fontVariant: ["tabular-nums"],
  },
});

const TimeLabel = registerComponent("TimeLabel", TimeLabelBase);

export { TimeLabel };
