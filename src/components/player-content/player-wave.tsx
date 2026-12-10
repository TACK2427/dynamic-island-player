import { clamp01 } from "@/utils/clamp01.util";
import { mix } from "@/utils/mix.util";
import { registerComponent } from "@/utils/register-component.util";
import { smoothstep } from "@/utils/smoothstep.util";
import type { FC } from "react";
import { StyleSheet } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import { Waveform } from "../ui/waveform";
import type { IPlayerWave } from "./interface";

const PlayerWaveBase: FC<IPlayerWave> = ({
  layout,
  progress,
  playing,
  color,
  colorEnd,
}) => {
  const { wave } = layout;

  const waveStyle = useAnimatedStyle(() => {
    const t: number = clamp01(progress.get());
    return {
      opacity: 1 - smoothstep(0.1, 0.5, t),
      transform: [
        { translateX: mix(wave.right, t) - wave.width },
        { translateY: mix(wave.centerY, t) - wave.height / 2 },
      ],
    };
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.origin,
        { width: wave.width, height: wave.height },
        waveStyle,
      ]}
    >
      <Waveform
        playing={playing}
        height={wave.height}
        color={color}
        colorEnd={colorEnd}
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  origin: {
    position: "absolute",
    left: 0,
    top: 0,
    transformOrigin: [0, 0, 0],
    justifyContent: "center",
  },
});

const PlayerWave = registerComponent("PlayerWave", PlayerWaveBase);

export { PlayerWave };
