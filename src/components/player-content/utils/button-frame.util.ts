import { PLAYER_BUTTON_SIZE, PLAYER_DOCK_CONTROLS_HEIGHT } from "@/constants/player.const";
import type { TFrameOffset } from "../interface";

const buttonFrame = (x: number): TFrameOffset => ({
  left: x - PLAYER_BUTTON_SIZE / 2,
  top: (PLAYER_DOCK_CONTROLS_HEIGHT - PLAYER_BUTTON_SIZE) / 2,
});

export { buttonFrame };
