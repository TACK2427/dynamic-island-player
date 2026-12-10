import type { TBackdropLook } from "@/modules/artwork-backdrop";
import type { WithTimingConfig } from "react-native-reanimated";
import { MOTION_EASE_IN_OUT } from "../motion.const";
import {
  PLAYER_HERO_BLUR_CURVE,
  PLAYER_HERO_BLUR_RADIUS,
  PLAYER_HERO_COLOR_START,
  PLAYER_HERO_SATURATION,
} from "../player.const";

const PLAYER_BACKDROP_REVEAL_TIMEOUT_MS: number = 1500;
const PLAYER_BACKDROP_REVEAL: WithTimingConfig = { duration: 380, easing: MOTION_EASE_IN_OUT };
const PLAYER_BACKDROP_STATIC_LOOK: TBackdropLook = {
  blurRadius: PLAYER_HERO_BLUR_RADIUS,
  blurCurve: PLAYER_HERO_BLUR_CURVE,
  saturation: PLAYER_HERO_SATURATION,
  colorStart: PLAYER_HERO_COLOR_START,
};

export {
  PLAYER_BACKDROP_REVEAL,
  PLAYER_BACKDROP_REVEAL_TIMEOUT_MS,
  PLAYER_BACKDROP_STATIC_LOOK,
};
