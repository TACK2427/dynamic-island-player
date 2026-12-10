import {
  TRANSPORT_BUTTON_HIT_SLOP,
  TRANSPORT_BUTTON_SIZE,
  TRANSPORT_GLYPH_SCALE,
  TRANSPORT_HIGHLIGHT_IN_MS,
  TRANSPORT_HIGHLIGHT_OUT_MS,
  TRANSPORT_PRESS_SPRING,
  TRANSPORT_RELEASE_SPRING,
} from "@/constants/components/transport-button.const";
import { MOTION_EASE_OUT } from "@/constants/motion.const";
import { PALETTE_ISLAND } from "@/constants/palette.const";
import { registerComponent } from "@/utils/register-component.util";
import { useState, type FC } from "react";
import { Pressable, StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import type { ITransportButton } from "./interface";
import { highlightFrame } from "./utils/highlight-frame.util";

const TransportButtonBase: FC<ITransportButton> = ({
  label,
  size = TRANSPORT_BUTTON_SIZE,
  highlightColor,
  onPress,
  children,
}) => {
  const highlight = useSharedValue<number>(0);
  const scale = useSharedValue<number>(1);
  const [presses, setPresses] = useState<number>(0);

  const highlightStyle = useAnimatedStyle(() => ({
    opacity: highlight.get(),
    backgroundColor: highlightColor ? highlightColor.get() : PALETTE_ISLAND.pressHighlight,
  }));
  const glyphStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
  }));

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={TRANSPORT_BUTTON_HIT_SLOP}
      onPressIn={() => {
        highlight.set(withTiming(1, { duration: TRANSPORT_HIGHLIGHT_IN_MS }));
        scale.set(withSpring(TRANSPORT_GLYPH_SCALE, TRANSPORT_PRESS_SPRING));
      }}
      onPressOut={() => {
        highlight.set(
          withTiming(0, { duration: TRANSPORT_HIGHLIGHT_OUT_MS, easing: MOTION_EASE_OUT }),
        );
        scale.set(withSpring(1, TRANSPORT_RELEASE_SPRING));
      }}
      onPress={() => {
        setPresses((count) => count + 1);
        onPress();
      }}
      style={[styles.button, { width: size, height: size }]}
    >
      <Animated.View
        style={[styles.highlight, highlightFrame(size), highlightStyle]}
        pointerEvents="none"
      />
      <Animated.View
        style={[styles.glyphHost, { width: size, height: size }, glyphStyle]}
        pointerEvents="none"
      >
        {typeof children === "function" ? children(presses) : children}
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
  },
  highlight: {
    position: "absolute",
  },
  glyphHost: {
    alignItems: "center",
    justifyContent: "center",
  },
});

const TransportButton = registerComponent("TransportButton", TransportButtonBase);

export { TransportButton };
