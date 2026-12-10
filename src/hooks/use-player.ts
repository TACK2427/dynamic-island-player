import type { TTrack } from "@/constants/interface";
import { PLAYER_START_AT, PLAYER_TICK_MS } from "@/constants/player.const";
import { reducePlayerPosition } from "@/utils/reduce-player-position.util";
import { wrapIndex } from "@/utils/wrap-index.util";
import { useCallback, useEffect, useReducer, useState } from "react";
import type { TPlayer } from "./interface";

const usePlayer = (
  playlist: readonly TTrack[],
  startAt: number = PLAYER_START_AT,
): TPlayer => {
  const [{ index, elapsed }, dispatch] = useReducer(reducePlayerPosition, {
    index: 0,
    elapsed: startAt,
  });
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => dispatch({ type: "tick", playlist }), PLAYER_TICK_MS);
    return () => clearInterval(id);
  }, [isPlaying, playlist]);

  const togglePlay = useCallback(() => setIsPlaying((playing) => !playing), []);
  const skipForward = useCallback(
    () => dispatch({ type: "skip", by: 1, playlist }),
    [playlist],
  );
  const skipBack = useCallback(
    () => dispatch({ type: "skip", by: -1, playlist }),
    [playlist],
  );
  const seek = useCallback(
    (seconds: number) => dispatch({ type: "seek", seconds, playlist }),
    [playlist],
  );

  return {
    track: playlist[index],
    upNext: playlist[wrapIndex(index + 1, playlist.length)],
    isPlaying,
    elapsed,
    togglePlay,
    skipBack,
    skipForward,
    seek,
  };
};

export { usePlayer };
