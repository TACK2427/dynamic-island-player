import {
  TRANSPORT_BUTTON_SIZE,
  TRANSPORT_HIGHLIGHT_SIZE,
} from "@/constants/components/transport-button.const";
import type { THighlightFrame } from "../interface";

const highlightFrame = (size: number): THighlightFrame => {
  const diameter: number = TRANSPORT_HIGHLIGHT_SIZE * (size / TRANSPORT_BUTTON_SIZE);
  return {
    width: diameter,
    height: diameter,
    left: (size - diameter) / 2,
    top: (size - diameter) / 2,
    borderRadius: diameter / 2,
  };
};

export { highlightFrame };
