import type { TPair } from "@/constants/interface";

const mix = (pair: TPair, t: number): number => {
  "worklet";
  return pair.island + (pair.full - pair.island) * t;
};

export { mix };
