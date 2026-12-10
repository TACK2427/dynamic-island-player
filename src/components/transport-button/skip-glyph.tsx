import {
  TRANSPORT_BUTTON_SIZE,
  TRANSPORT_SKIP_ROLL_MS,
} from "@/constants/components/transport-button.const";
import { MOTION_EASE_IN_OUT } from "@/constants/motion.const";
import { registerComponent } from "@/utils/register-component.util";
import { useEffect, type FC } from "react";
import { StyleSheet, View } from "react-native";
import { useSharedValue, withSequence, withTiming } from "react-native-reanimated";
import type { ISkipGlyph } from "./interface";
import { SkipTriangle } from "./skip-triangle";

const SkipGlyphBase: FC<ISkipGlyph> = ({
  direction,
  pressCount,
  size = TRANSPORT_BUTTON_SIZE,
  tint,
}) => {
  const progress = useSharedValue<number>(0);

  useEffect(() => {
    if (pressCount === 0) return;
    progress.set(
      withSequence(
        withTiming(0, { duration: 0 }),
        withTiming(1, { duration: TRANSPORT_SKIP_ROLL_MS, easing: MOTION_EASE_IN_OUT }),
        withTiming(0, { duration: 0 }),
      ),
    );
  }, [pressCount, progress]);

  return (
    <View
      style={[{ width: size, height: size }, direction === "backward" && styles.mirrored]}
      pointerEvents="none"
    >
      <SkipTriangle progress={progress} role="arriving" size={size} tint={tint} />
      <SkipTriangle progress={progress} role="advancing" size={size} tint={tint} />
      <SkipTriangle progress={progress} role="leaving" size={size} tint={tint} />
    </View>
  );
};

const styles = StyleSheet.create({
  mirrored: {
    transform: [{ scaleX: -1 }],
  },
});

const SkipGlyph = registerComponent("SkipGlyph", SkipGlyphBase);

export { SkipGlyph };
