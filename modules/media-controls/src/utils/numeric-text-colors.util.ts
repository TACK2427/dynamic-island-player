import type { TNumericColors, TProcessedNumericColors } from "../interface";
import { processTint } from "./process-tint.util";

const numericTextColors = <T extends TNumericColors>(
  colors: T,
): TProcessedNumericColors => ({
  islandColor: processTint(colors.islandColor),
  fullColor: processTint(colors.fullColor),
  islandActiveColor: processTint(colors.islandActiveColor),
  fullActiveColor: processTint(colors.fullActiveColor),
});

export { numericTextColors };
