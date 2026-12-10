import type { TIslandLayout } from "@/constants/interface";
import {
  ISLAND_COMPACT_SIDE_EXTENSION,
  ISLAND_EXPANDED_HEIGHT,
  ISLAND_EXPANDED_RADIUS,
  ISLAND_EXPANDED_SIDE_MARGIN,
  ISLAND_FALLBACK_TOP,
  ISLAND_FULL_RADIUS,
  ISLAND_HARDWARE_HEIGHT,
  ISLAND_HARDWARE_INSET_BELOW,
  ISLAND_HARDWARE_MIN_INSET,
  ISLAND_HARDWARE_WIDTH,
} from "@/constants/island.const";
import { useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const useIslandLayout = (): TIslandLayout => {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const hasHardwareIsland: boolean = insets.top >= ISLAND_HARDWARE_MIN_INSET;

  return {
    screen: { width, height },
    insets: { top: insets.top, bottom: insets.bottom },
    centerX: width / 2,
    top: hasHardwareIsland
      ? insets.top - ISLAND_HARDWARE_INSET_BELOW - ISLAND_HARDWARE_HEIGHT
      : ISLAND_FALLBACK_TOP,
    hasHardwareIsland,
    compact: {
      width: ISLAND_HARDWARE_WIDTH + ISLAND_COMPACT_SIDE_EXTENSION * 2,
      height: ISLAND_HARDWARE_HEIGHT,
    },
    expanded: {
      width: width - ISLAND_EXPANDED_SIDE_MARGIN * 2,
      height: ISLAND_EXPANDED_HEIGHT,
      radius: ISLAND_EXPANDED_RADIUS,
    },
    fullRadius: ISLAND_FULL_RADIUS,
  };
};

export { useIslandLayout };
