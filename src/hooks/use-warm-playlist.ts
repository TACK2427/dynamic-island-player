import type { TTrack } from "@/constants/interface";
import { prefetchVideo } from "@/modules/artwork-backdrop";
import { Image } from "expo-image";
import { useEffect, useState } from "react";

const useWarmPlaylist = (playlist: readonly TTrack[], current: TTrack) => {
  const [from] = useState<number>(() => Math.max(0, playlist.indexOf(current)));

  useEffect(() => {
    const order: TTrack[] = playlist.map(
      (_track, index) => playlist[(from + index) % playlist.length],
    );

    for (const track of order) {
      if (track.thumbnail) void Image.prefetch(track.thumbnail);
      if (track.artwork) void Image.prefetch(track.artwork, "disk");
    }

    let cancelled: boolean = false;
    void (async () => {
      for (const track of order) {
        if (cancelled) return;
        if (track.video) await prefetchVideo(track.video);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [playlist, from]);
};

export { useWarmPlaylist };
