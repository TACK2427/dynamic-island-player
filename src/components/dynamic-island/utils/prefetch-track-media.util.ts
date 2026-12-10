import type { TTrack } from "@/constants/interface";
import { prefetchArtwork, prefetchVideo } from "@/modules/artwork-backdrop";
import { Image } from "expo-image";

const prefetchTrackMedia = (track: TTrack | undefined, heroAspect: number) => {
  if (!track) return;
  if (track.artwork) {
    void prefetchArtwork(track.artwork, heroAspect);
    void Image.prefetch(track.artwork);
  }
  if (track.thumbnail) void Image.prefetch(track.thumbnail);
  if (track.video) void prefetchVideo(track.video);
};

export { prefetchTrackMedia };
