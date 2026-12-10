import type { TPlayerColors } from "@/constants/interface";
import { PALETTE_NEUTRAL_TRACK } from "@/constants/palette.const";
import { withAlpha } from "@/utils/with-alpha.util";
import type { TPaletteSource } from "../interface";

const playerColors = (source: TPaletteSource): TPlayerColors => {
  const palette = source ?? PALETTE_NEUTRAL_TRACK;
  return {
    page: palette.background,
    ink: palette.primaryText,
    sub: palette.secondaryText,
    faint: palette.tertiaryText,
    track: withAlpha(palette.primaryText, 0.2),
    highlight: withAlpha(palette.primaryText, palette.isDark ? 0.18 : 0.12),
    scheme: palette.isDark ? "dark" : "light",
  };
};

export { playerColors };
