import { PLAYER_RESTART_THRESHOLD } from "@/constants/player.const";
import type { TPlayerAction, TPlayerPosition } from "@/hooks/interface";
import { wrapIndex } from "./wrap-index.util";

const reducePlayerPosition = (
  state: TPlayerPosition,
  action: TPlayerAction,
): TPlayerPosition => {
  const count: number = action.playlist.length;
  switch (action.type) {
    case "tick": {
      const elapsed: number = state.elapsed + 1;
      return elapsed >= action.playlist[state.index].duration
        ? { index: wrapIndex(state.index + 1, count), elapsed: 0 }
        : { ...state, elapsed };
    }
    case "skip":
      if (action.by < 0 && state.elapsed > PLAYER_RESTART_THRESHOLD) {
        return { ...state, elapsed: 0 };
      }
      return { index: wrapIndex(state.index + action.by, count), elapsed: 0 };
    case "seek": {
      const max: number = action.playlist[state.index].duration - 1;
      return {
        ...state,
        elapsed: Math.round(Math.min(max, Math.max(0, action.seconds))),
      };
    }
  }
};

export { reducePlayerPosition };
