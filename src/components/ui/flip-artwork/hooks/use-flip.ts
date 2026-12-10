import {
  FLIP_ARTWORK_BLUR,
  FLIP_ARTWORK_BLUR_RISE,
  FLIP_ARTWORK_EDGE_ON,
  FLIP_ARTWORK_HALF_TURN,
  FLIP_ARTWORK_SPRING,
} from "@/constants/components/flip-artwork.const";
import { useEffect, useRef, useState } from "react";
import { useDerivedValue, useSharedValue, withSpring } from "react-native-reanimated";
import type { TFlip, TFlipArt, TFlipFaces } from "../interface";
import { slotAt } from "../utils/slot-at.util";

const useFlip = ({ id, color, source }: TFlipArt, size: number): TFlip => {
  const [faces, setFaces] = useState<TFlipFaces>(() => [{ id, color, source }, { id }]);
  const angle = useSharedValue<number>(0);
  const goal = useSharedValue<number>(0);
  const start = useSharedValue<number>(0);
  const shownId = useRef<string>(id);

  useEffect(() => {
    const next: TFlipArt = { id, color, source };

    if (id === shownId.current) {
      const slot: number = slotAt(goal.get());
      setFaces((current) => {
        const face: TFlipArt = current[slot];
        if (face.color === color && face.source === source) return current;
        return slot === 0 ? [next, current[1]] : [current[0], next];
      });
      return;
    }
    shownId.current = id;

    const now: number = angle.get();
    let target: number = goal.get();
    if (Math.abs(target - now) < FLIP_ARTWORK_EDGE_ON) {
      if (Math.abs(target - now) < 1) start.set(now);
      target += FLIP_ARTWORK_HALF_TURN;
    }
    goal.set(target);

    const slot: number = slotAt(target);
    setFaces((current) => (slot === 0 ? [next, current[1]] : [current[0], next]));
    angle.set(withSpring(target, FLIP_ARTWORK_SPRING));
  }, [id, color, source, angle, goal, start]);

  const blur = useDerivedValue<number>(() => {
    const travelled: number = Math.abs(angle.get() - start.get());
    const remaining: number = Math.abs(goal.get() - angle.get());
    const rise: number = Math.min(1, travelled / FLIP_ARTWORK_BLUR_RISE);
    const fall: number = Math.sqrt(
      Math.sin((Math.PI / 2) * Math.min(1, remaining / FLIP_ARTWORK_EDGE_ON)),
    );
    return size * FLIP_ARTWORK_BLUR * Math.min(rise, fall);
  });

  return { faces, angle, blur };
};

export { useFlip };
