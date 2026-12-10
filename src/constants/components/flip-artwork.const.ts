import type { WithSpringConfig } from "react-native-reanimated";

const FLIP_ARTWORK_SPRING: WithSpringConfig = { mass: 1, stiffness: 195, damping: 25 };
const FLIP_ARTWORK_BLUR: number = 0.07;
const FLIP_ARTWORK_HALF_TURN: number = 180;
const FLIP_ARTWORK_EDGE_ON: number = 90;
const FLIP_ARTWORK_BLUR_RISE: number = 45;
const FLIP_ARTWORK_PERSPECTIVE: number = 6;

export {
  FLIP_ARTWORK_BLUR,
  FLIP_ARTWORK_BLUR_RISE,
  FLIP_ARTWORK_EDGE_ON,
  FLIP_ARTWORK_HALF_TURN,
  FLIP_ARTWORK_PERSPECTIVE,
  FLIP_ARTWORK_SPRING,
};
