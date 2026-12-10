import type { TIslandLayout, TMorphLayout } from "@/constants/interface";
import { useMemo } from "react";
import { computeMorphLayout } from "../utils/compute-morph-layout.util";

const useMorphLayout = (island: TIslandLayout): TMorphLayout => {
  const { width, height } = island.screen;
  const { top: safeTop, bottom: safeBottom } = island.insets;
  const { width: openWidth, height: openHeight } = island.expanded;
  const { top, fullRadius } = island;

  return useMemo(
    () =>
      computeMorphLayout({
        screen: { width, height },
        insets: { top: safeTop, bottom: safeBottom },
        top,
        fullRadius,
        expanded: { width: openWidth, height: openHeight },
      }),
    [width, height, safeTop, safeBottom, top, fullRadius, openWidth, openHeight],
  );
};

export { useMorphLayout };
