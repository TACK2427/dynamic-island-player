import {
  PLAYER_CONTENT_COVER_SETTLE,
  PLAYER_CONTENT_COVER_WAKE,
  PLAYER_CONTENT_HANDOFF_HYSTERESIS,
  PLAYER_CONTENT_SETTLE_TIMING,
  PLAYER_CONTENT_WAKE_TIMING,
} from "@/constants/components/player-content.const";
import { clamp01 } from "@/utils/clamp01.util";
import {
  useAnimatedReaction,
  useSharedValue,
  withTiming,
  type SharedValue,
} from "react-native-reanimated";

const useCoverHandoff = (progress: SharedValue<number>): SharedValue<number> => {
  const alive = useSharedValue<number>(0);
  const aliveTarget = useSharedValue<number>(0);
  const turn = useSharedValue<number>(0);

  useAnimatedReaction(
    () => clamp01(progress.get()),
    (t) => {
      if (aliveTarget.get() === 0) {
        turn.set(Math.min(turn.get(), t));
        if (t > PLAYER_CONTENT_COVER_WAKE && t > turn.get() + PLAYER_CONTENT_HANDOFF_HYSTERESIS / 2) {
          turn.set(t);
          aliveTarget.set(1);
          alive.set(withTiming(1, PLAYER_CONTENT_WAKE_TIMING));
        }
        return;
      }
      turn.set(Math.max(turn.get(), t));
      if (t < PLAYER_CONTENT_COVER_SETTLE && t < turn.get() - PLAYER_CONTENT_HANDOFF_HYSTERESIS) {
        turn.set(t);
        aliveTarget.set(0);
        alive.set(withTiming(0, PLAYER_CONTENT_SETTLE_TIMING));
      }
    },
  );

  return alive;
};

export { useCoverHandoff };
