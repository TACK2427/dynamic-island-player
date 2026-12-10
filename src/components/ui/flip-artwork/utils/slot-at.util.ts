import { FLIP_ARTWORK_HALF_TURN } from "@/constants/components/flip-artwork.const";

const slotAt = (angle: number): number => Math.round(angle / FLIP_ARTWORK_HALF_TURN) % 2;

export { slotAt };
