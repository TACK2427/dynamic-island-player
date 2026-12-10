import snapshot from "@/data/apple-playlist.json";
import { heroArtworkPx } from "@/utils/hero-artwork-px.util";
import { toTrack } from "@/utils/to-track.util";
import type { TSnapshotTrack, TTrack } from "./interface";

const PLAYLIST_TRACKS: readonly TTrack[] = (snapshot.tracks as TSnapshotTrack[]).map(
  (song) => toTrack(song, heroArtworkPx()),
);

export { PLAYLIST_TRACKS };
