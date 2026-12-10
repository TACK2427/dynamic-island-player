import type { TTrack } from "@/constants/interface";
import { useEffect } from "react";
import { prefetchTrackMedia } from "../utils/prefetch-track-media.util";

const usePrefetchTracks = (track: TTrack, upNext: TTrack, heroAspect: number) => {
  useEffect(() => {
    prefetchTrackMedia(track, heroAspect);
    prefetchTrackMedia(upNext, heroAspect);
  }, [track, upNext, heroAspect]);
};

export { usePrefetchTracks };
