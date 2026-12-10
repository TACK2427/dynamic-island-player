import { DYNAMIC_ISLAND_PALETTE_EASE } from "@/constants/components/dynamic-island.const";
import type { TPaletteValues, TPlayerColors } from "@/constants/interface";
import { useEffect } from "react";
import { useSharedValue, withTiming } from "react-native-reanimated";

const usePaletteValues = (colors: TPlayerColors): TPaletteValues => {
  const page = useSharedValue<string>(colors.page);
  const ink = useSharedValue<string>(colors.ink);
  const sub = useSharedValue<string>(colors.sub);
  const faint = useSharedValue<string>(colors.faint);
  const track = useSharedValue<string>(colors.track);
  const highlight = useSharedValue<string>(colors.highlight);

  useEffect(() => {
    page.set(withTiming(colors.page, DYNAMIC_ISLAND_PALETTE_EASE));
    ink.set(withTiming(colors.ink, DYNAMIC_ISLAND_PALETTE_EASE));
    sub.set(withTiming(colors.sub, DYNAMIC_ISLAND_PALETTE_EASE));
    faint.set(withTiming(colors.faint, DYNAMIC_ISLAND_PALETTE_EASE));
    track.set(withTiming(colors.track, DYNAMIC_ISLAND_PALETTE_EASE));
    highlight.set(withTiming(colors.highlight, DYNAMIC_ISLAND_PALETTE_EASE));
  }, [colors, page, ink, sub, faint, track, highlight]);

  return { page, ink, sub, faint, track, highlight };
};

export { usePaletteValues };
