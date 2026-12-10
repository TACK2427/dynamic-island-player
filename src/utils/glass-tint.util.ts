import {
  GLASS_TINT_ALPHA_DARK,
  GLASS_TINT_ALPHA_LIGHT,
  GLASS_TINT_COLOR,
} from "@/constants/glass.const";
import type { TPlayerColors } from "@/constants/interface";
import { withAlpha } from "./with-alpha.util";

const glassTint = (colors: TPlayerColors): string =>
  withAlpha(
    GLASS_TINT_COLOR,
    colors.scheme === "light" ? GLASS_TINT_ALPHA_LIGHT : GLASS_TINT_ALPHA_DARK,
  );

export { glassTint };
