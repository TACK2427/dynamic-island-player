import {
  TRANSPORT_BUTTON_SIZE,
  TRANSPORT_TRIANGLE_DRIFT,
  TRANSPORT_TRIANGLE_PITCH,
  TRANSPORT_TRIANGLE_SIZE,
  TRANSPORT_TRIANGLE_SWELL,
} from "@/constants/components/transport-button.const";
import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { StyleSheet } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import { MorphSymbol } from "../ui/morph-symbol";
import type { ISkipTriangle } from "./interface";

const SkipTriangleBase: FC<ISkipTriangle> = ({ progress, role, size, tint }) => {
  const ratio: number = size / TRANSPORT_BUTTON_SIZE;
  const triangle: number = TRANSPORT_TRIANGLE_SIZE * ratio;
  const pitch: number = TRANSPORT_TRIANGLE_PITCH * ratio;
  const drift: number = TRANSPORT_TRIANGLE_DRIFT * ratio;

  const style = useAnimatedStyle(() => {
    const p: number = progress.get();
    const back: number = -pitch / 2;
    const front: number = pitch / 2;
    if (role === "leaving") {
      return {
        opacity: 1 - p,
        transform: [{ translateX: front + drift * p }, { scale: 1 - p }],
      };
    }
    if (role === "advancing") {
      return {
        opacity: 1,
        transform: [
          { translateX: back + pitch * p },
          { scale: 1 + TRANSPORT_TRIANGLE_SWELL * Math.sin(Math.PI * p) },
        ],
      };
    }
    return {
      opacity: p,
      transform: [{ translateX: back - drift * (1 - p) }, { scale: p }],
    };
  });

  return (
    <Animated.View
      style={[
        styles.triangle,
        {
          left: (size - triangle) / 2,
          top: (size - triangle) / 2,
          width: triangle,
          height: triangle,
        },
        style,
      ]}
    >
      <MorphSymbol name="play.fill" size={triangle} {...tint} />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  triangle: {
    position: "absolute",
  },
});

const SkipTriangle = registerComponent("SkipTriangle", SkipTriangleBase);

export { SkipTriangle };
