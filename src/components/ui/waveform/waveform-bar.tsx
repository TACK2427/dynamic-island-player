import {
  WAVEFORM_BAR_WIDTH,
  WAVEFORM_WIDTH_EXPANSION,
} from "@/constants/components/waveform.const";
import { clamp01 } from "@/utils/clamp01.util";
import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import type { IWaveformBar } from "./interface";

const WaveformBarBase: FC<IWaveformBar> = ({
  levels,
  index,
  maxHeight,
  color,
}) => {
  const style = useAnimatedStyle(() => {
    const value: number = clamp01(levels.get()[index] ?? 0);
    const width: number =
      WAVEFORM_BAR_WIDTH * (1 + WAVEFORM_WIDTH_EXPANSION * value);
    return {
      width,
      height: WAVEFORM_BAR_WIDTH + (maxHeight - WAVEFORM_BAR_WIDTH) * value,
      borderRadius: width / 2,
    };
  });

  return (
    <View style={styles.slot}>
      <Animated.View style={[{ backgroundColor: color }, style]} />
    </View>
  );
};

const styles = StyleSheet.create({
  slot: {
    width: WAVEFORM_BAR_WIDTH,
    alignItems: "center",
    justifyContent: "center",
    overflow: "visible",
  },
});

const WaveformBar = registerComponent("WaveformBar", WaveformBarBase);

export { WaveformBar };
