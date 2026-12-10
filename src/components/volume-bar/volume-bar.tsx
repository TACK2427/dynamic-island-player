import {
  VOLUME_BAR_ICON_SIZE,
  VOLUME_BAR_LABEL,
} from "@/constants/components/volume-bar.const";
import {
  SLIDER_GROW,
  SLIDER_HIT_SLOP,
  SLIDER_ROW_HEIGHT,
  SLIDER_TRACK_HEIGHT,
} from "@/constants/slider.const";
import { SystemVolumeHost } from "@/modules/media-controls";
import { registerComponent } from "@/utils/register-component.util";
import { SymbolView } from "expo-symbols";
import type { FC } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
} from "react-native-reanimated";
import { useVolumeDrag } from "./hooks/use-volume-drag";
import type { IVolumeBar } from "./interface";

const VolumeBarBase: FC<IVolumeBar> = ({ colors, visible }) => {
  const { volume, value, active, onLayout, onGrant, onMove, onRelease } = useVolumeDrag();
  const rest: string = colors.sub;
  const held: string = colors.ink;

  const trackStyle = useAnimatedStyle(() => {
    const height: number = interpolate(
      active.get(),
      [0, 1],
      [SLIDER_TRACK_HEIGHT, SLIDER_TRACK_HEIGHT * SLIDER_GROW],
    );
    return { height, borderRadius: height / 2 };
  });

  const fillStyle = useAnimatedStyle(() => ({
    width: `${value.get() * 100}%`,
    backgroundColor: interpolateColor(active.get(), [0, 1], [rest, held]),
  }));

  return (
    <View style={styles.row}>
      <SymbolView name="speaker.fill" size={VOLUME_BAR_ICON_SIZE} tintColor={colors.sub} />
      <View
        style={styles.hitArea}
        hitSlop={{ top: SLIDER_HIT_SLOP, bottom: SLIDER_HIT_SLOP }}
        onLayout={onLayout}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderTerminationRequest={() => false}
        onResponderGrant={onGrant}
        onResponderMove={onMove}
        onResponderRelease={onRelease}
        onResponderTerminate={onRelease}
        accessibilityRole="adjustable"
        accessibilityLabel={VOLUME_BAR_LABEL}
        accessibilityValue={{ min: 0, max: 100, now: Math.round(volume * 100) }}
      >
        <Animated.View style={[styles.track, { backgroundColor: colors.track }, trackStyle]}>
          <Animated.View style={[styles.fill, fillStyle]} />
        </Animated.View>
      </View>
      <SymbolView name="speaker.wave.3.fill" size={VOLUME_BAR_ICON_SIZE} tintColor={colors.sub} />
      {visible && <SystemVolumeHost style={styles.host} />}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    height: SLIDER_ROW_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  hitArea: {
    flex: 1,
    height: SLIDER_ROW_HEIGHT,
    justifyContent: "center",
  },
  track: {
    overflow: "hidden",
  },
  fill: {
    height: "100%",
  },
  host: {
    position: "absolute",
    left: 0,
    top: 0,
    width: 1,
    height: 1,
  },
});

const VolumeBar = registerComponent("VolumeBar", VolumeBarBase);

export { VolumeBar };
