import type { TMorphDock, TPoint } from "@/constants/interface";
import { mix } from "@/utils/mix.util";

const pointOnControls = (
  x: number,
  centerX: number,
  t: number,
  frame: number,
  dock: TMorphDock,
): TPoint => {
  "worklet";
  const grow: number = mix(dock.scale, t) / dock.scale.island;
  return { x: centerX + (x - centerX) * grow, y: frame - mix(dock.bottom, t) };
};

export { pointOnControls };
