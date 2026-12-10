import {
  DYNAMIC_ISLAND_DISMISS_DISTANCE,
  DYNAMIC_ISLAND_DISMISS_VELOCITY,
  DYNAMIC_ISLAND_MORPH_PROJECTION,
  DYNAMIC_ISLAND_MORPH_SPRING,
  DYNAMIC_ISLAND_MORPH_TAP_SPRING,
  DYNAMIC_ISLAND_RUBBER_MAX,
  DYNAMIC_ISLAND_RUBBER_RANGE,
  DYNAMIC_ISLAND_TOP_GRABBER_REACH,
} from "@/constants/components/dynamic-island.const";
import { clamp01 } from "@/utils/clamp01.util";
import {
  useCompetingGestures,
  usePanGesture,
  useTapGesture,
  type ComposedGesture,
} from "react-native-gesture-handler";
import { cancelAnimation, useSharedValue, withSpring } from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import type { TIslandGestureOptions } from "../interface";

const useIslandGesture = ({ motion, morph }: TIslandGestureOptions): ComposedGesture => {
  const { expanded, setLive, collapse, progress, stretch } = motion;
  const { travel, topGrabberY } = morph;
  const dragFrom = useSharedValue<number>(0);

  const pan = usePanGesture({
    enabled: expanded,
    activeOffsetY: [-10, 10],
    failOffsetX: [-24, 24],
    onActivate: () => {
      "worklet";
      cancelAnimation(progress);
      cancelAnimation(stretch);
      dragFrom.set(clamp01(progress.get()));
      scheduleOnRN(setLive, true);
    },
    onUpdate: (event) => {
      "worklet";
      const raw: number = dragFrom.get() + event.translationY / travel;
      progress.set(clamp01(raw));
      const over: number = Math.max(0, -raw * travel);
      stretch.set(-DYNAMIC_ISLAND_RUBBER_MAX * (1 - Math.exp(-over / DYNAMIC_ISLAND_RUBBER_RANGE)));
    },
    onDeactivate: (event) => {
      "worklet";
      const raw: number = dragFrom.get() + event.translationY / travel;
      const velocity: number = event.velocityY / travel;

      if (
        dragFrom.get() < 0.01 &&
        raw <= 0 &&
        (event.translationY < -DYNAMIC_ISLAND_DISMISS_DISTANCE ||
          event.velocityY < -DYNAMIC_ISLAND_DISMISS_VELOCITY)
      ) {
        scheduleOnRN(collapse);
        return;
      }

      stretch.set(withSpring(0, DYNAMIC_ISLAND_MORPH_SPRING));
      const target: number =
        clamp01(progress.get()) + velocity * DYNAMIC_ISLAND_MORPH_PROJECTION > 0.5 ? 1 : 0;
      progress.set(
        withSpring(target, { ...DYNAMIC_ISLAND_MORPH_SPRING, velocity }, (finished) => {
          if (finished && target === 0) scheduleOnRN(setLive, false);
        }),
      );
    },
  });

  const tap = useTapGesture({
    enabled: expanded,
    maxDistance: 10,
    onActivate: (event) => {
      "worklet";
      const opening: boolean = clamp01(progress.get()) < 0.5;
      if (!opening && event.y > topGrabberY + DYNAMIC_ISLAND_TOP_GRABBER_REACH) return;
      cancelAnimation(progress);
      cancelAnimation(stretch);
      stretch.set(withSpring(0, DYNAMIC_ISLAND_MORPH_SPRING));
      if (opening) scheduleOnRN(setLive, true);
      progress.set(
        withSpring(opening ? 1 : 0, DYNAMIC_ISLAND_MORPH_TAP_SPRING, (finished) => {
          if (finished && !opening) scheduleOnRN(setLive, false);
        }),
      );
    },
  });

  return useCompetingGestures(pan, tap);
};

export { useIslandGesture };
