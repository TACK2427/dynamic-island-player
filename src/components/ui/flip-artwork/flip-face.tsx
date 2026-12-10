import {
  FLIP_ARTWORK_EDGE_ON,
  FLIP_ARTWORK_HALF_TURN,
  FLIP_ARTWORK_PERSPECTIVE,
} from "@/constants/components/flip-artwork.const";
import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { StyleSheet } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import { Artwork } from "../artwork";
import { MotionBlur } from "../motion-blur";
import type { IFlipFace } from "./interface";

const FlipFaceBase: FC<IFlipFace> = ({
  art,
  offset,
  angle,
  blur,
  size,
  radius,
  animatedRadius,
}) => {
  const style = useAnimatedStyle(() => {
    let turn: number = (angle.get() - offset) % (FLIP_ARTWORK_HALF_TURN * 2);
    if (turn > FLIP_ARTWORK_HALF_TURN) turn -= FLIP_ARTWORK_HALF_TURN * 2;
    if (turn <= -FLIP_ARTWORK_HALF_TURN) turn += FLIP_ARTWORK_HALF_TURN * 2;
    return {
      opacity: Math.abs(turn) < FLIP_ARTWORK_EDGE_ON ? 1 : 0,
      transform: [
        { perspective: size * FLIP_ARTWORK_PERSPECTIVE },
        { rotateY: `${turn}deg` },
      ],
      borderRadius: animatedRadius ? animatedRadius.get() : radius,
    };
  });

  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.clip, style]}>
      <MotionBlur blur={blur} opaque style={StyleSheet.absoluteFill}>
        <Artwork size={size} radius={0} color={art.color} source={art.source} />
      </MotionBlur>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  clip: {
    overflow: "hidden",
    borderCurve: "continuous",
  },
});

const FlipFace = registerComponent("FlipFace", FlipFaceBase);

export { FlipFace };
