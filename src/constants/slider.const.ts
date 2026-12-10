import type { WithSpringConfig } from "react-native-reanimated";

const SLIDER_TRACK_HEIGHT: number = 7;
const SLIDER_ROW_HEIGHT: number = 20;
const SLIDER_HIT_SLOP: number = 14;
const SLIDER_GROW: number = 11.3 / 7;
const SLIDER_WIDEN: number = 4;
const SLIDER_GRAB_SPRING: WithSpringConfig = { mass: 1, stiffness: 420, damping: 30 };
const SLIDER_RELEASE_SPRING: WithSpringConfig = { mass: 1, stiffness: 300, damping: 26 };

export {
  SLIDER_GRAB_SPRING,
  SLIDER_GROW,
  SLIDER_HIT_SLOP,
  SLIDER_RELEASE_SPRING,
  SLIDER_ROW_HEIGHT,
  SLIDER_TRACK_HEIGHT,
  SLIDER_WIDEN,
};
