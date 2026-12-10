import { PLAYER_CONTROL_SLOT } from "@/constants/player.const";
import type { TFrameOffset } from "../interface";

const iconFrame = (x: number, y: number): TFrameOffset => ({
  left: x - PLAYER_CONTROL_SLOT / 2,
  top: y - PLAYER_CONTROL_SLOT / 2,
});

export { iconFrame };
