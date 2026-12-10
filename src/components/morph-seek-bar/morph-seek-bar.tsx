import {
  MORPH_SEEK_BAR_FORMAT_SIZE,
  MORPH_SEEK_BAR_LABEL,
  MORPH_SEEK_BAR_LOGO_GAP,
  MORPH_SEEK_BAR_PILL_FILL_ALPHA,
  MORPH_SEEK_BAR_PILL_PADDING_X,
  MORPH_SEEK_BAR_PILL_PADDING_Y,
  MORPH_SEEK_BAR_TIME_BOX,
} from "@/constants/components/morph-seek-bar.const";
import { PLAYER_TIMES_BELOW_SEEK } from "@/constants/player.const";
import { SLIDER_HIT_SLOP, SLIDER_ROW_HEIGHT } from "@/constants/slider.const";
import { formatTime } from "@/utils/format-time.util";
import { registerComponent } from "@/utils/register-component.util";
import { withAlpha } from "@/utils/with-alpha.util";
import type { FC } from "react";
import { StyleSheet, View } from "react-native";
import Animated from "react-native-reanimated";
import { FormatMark } from "./format-mark";
import { useSeekBarStyles } from "./hooks/use-seek-bar-styles";
import { useSeekScrub } from "./hooks/use-seek-scrub";
import type { IMorphSeekBar } from "./interface";
import { TimeLabel } from "./time-label";

const MorphSeekBarBase: FC<IMorphSeekBar> = ({
  elapsed,
  duration,
  onSeek,
  layout,
  progress,
  frame,
  palette,
  colors,
  format,
  formatColor,
  extrasStyle,
}) => {
  const { seek, screenWidth } = layout;
  const { value, active, shown, onGrant, onMove, onRelease, onTerminate } = useSeekScrub({
    elapsed,
    duration,
    onSeek,
    seek,
    progress,
  });
  const {
    rowStyle,
    barStyle,
    trackStyle,
    fillStyle,
    timeColor,
    leftTimeStyle,
    rightTimeStyle,
  } = useSeekBarStyles({ seek, progress, frame, palette, value, active });

  return (
    <Animated.View
      pointerEvents="box-none"
      style={[styles.row, { width: screenWidth }, rowStyle]}
    >
      <Animated.View style={[styles.time, styles.timeLeft, leftTimeStyle]}>
        <TimeLabel
          text={formatTime(shown)}
          align="left"
          colors={colors}
          progress={progress}
          active={active}
          fallbackStyle={timeColor}
        />
      </Animated.View>
      <Animated.View style={[styles.time, styles.timeRight, rightTimeStyle]}>
        <TimeLabel
          text={`−${formatTime(duration - shown)}`}
          align="right"
          countsDown
          colors={colors}
          progress={progress}
          active={active}
          fallbackStyle={timeColor}
        />
      </Animated.View>

      {!!format && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.format,
            { width: screenWidth, transform: [{ translateY: PLAYER_TIMES_BELOW_SEEK }] },
            extrasStyle,
          ]}
        >
          <View
            style={[
              styles.formatPill,
              { backgroundColor: withAlpha(formatColor, MORPH_SEEK_BAR_PILL_FILL_ALPHA) },
            ]}
          >
            <FormatMark format={format} color={formatColor} />
            <Animated.Text style={[styles.formatText, { color: formatColor }]}>
              {format}
            </Animated.Text>
          </View>
        </Animated.View>
      )}

      <Animated.View
        style={[styles.hitArea, barStyle]}
        hitSlop={{ top: SLIDER_HIT_SLOP, bottom: SLIDER_HIT_SLOP }}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderTerminationRequest={() => false}
        onResponderGrant={onGrant}
        onResponderMove={onMove}
        onResponderRelease={onRelease}
        onResponderTerminate={onTerminate}
        accessibilityRole="adjustable"
        accessibilityLabel={MORPH_SEEK_BAR_LABEL}
        accessibilityValue={{ min: 0, max: duration, now: Math.round(shown) }}
      >
        <Animated.View style={[styles.track, trackStyle]}>
          <Animated.View style={[styles.fill, fillStyle]} />
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  row: {
    position: "absolute",
    left: 0,
    top: 0,
    height: SLIDER_ROW_HEIGHT,
  },
  hitArea: {
    position: "absolute",
    top: 0,
    height: SLIDER_ROW_HEIGHT,
    justifyContent: "center",
  },
  track: {
    overflow: "hidden",
  },
  fill: {
    height: "100%",
  },
  time: {
    position: "absolute",
    left: 0,
    top: 0,
    width: MORPH_SEEK_BAR_TIME_BOX,
    height: SLIDER_ROW_HEIGHT,
  },
  timeLeft: {
    transformOrigin: "left center",
  },
  timeRight: {
    transformOrigin: "right center",
  },
  format: {
    position: "absolute",
    left: 0,
    top: 0,
    height: SLIDER_ROW_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  formatPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: MORPH_SEEK_BAR_LOGO_GAP,
    paddingHorizontal: MORPH_SEEK_BAR_PILL_PADDING_X,
    paddingVertical: MORPH_SEEK_BAR_PILL_PADDING_Y,
    borderRadius: 999,
    borderCurve: "continuous",
  },
  formatText: {
    fontSize: MORPH_SEEK_BAR_FORMAT_SIZE,
    fontWeight: "500",
  },
});

const MorphSeekBar = registerComponent("MorphSeekBar", MorphSeekBarBase);

export { MorphSeekBar };
