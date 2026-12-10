import { Easing, type EasingFunction } from "react-native-reanimated";

const MOTION_EASE_OUT: EasingFunction = Easing.out(Easing.cubic);
const MOTION_EASE_IN_OUT: EasingFunction = Easing.inOut(Easing.quad);

export { MOTION_EASE_IN_OUT, MOTION_EASE_OUT };
