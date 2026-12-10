import type { TProcessedTint, TTintMix } from "../interface";
import { processTint } from "./process-tint.util";

const tintColors = ({ islandColor, fullColor }: TTintMix): TProcessedTint => ({
  islandColor: processTint(islandColor),
  fullColor: processTint(fullColor),
});

export { tintColors };
