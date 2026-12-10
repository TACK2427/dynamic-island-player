import type { TSnapshotTrack, TTrack } from "@/constants/interface";
import {
  TRACK_FALLBACK_COLOR,
  TRACK_THUMBNAIL_PX,
} from "@/constants/track.const";
import { artworkUrl } from "@/providers/apple-music";
import { accentColors } from "./accent-color.util";
import { audioFormat } from "./audio-format.util";

const toTrack = (song: TSnapshotTrack, heroPx: number): TTrack => {
  const colors = song.artwork?.colors;
  const accent = colors
    ? accentColors(colors.background, colors.primaryText)
    : { light: TRACK_FALLBACK_COLOR, deep: TRACK_FALLBACK_COLOR };
  return {
    id: song.id,
    title: song.title,
    artist: song.artist,
    album: song.album,
    duration: song.duration,
    color: accent.light,
    colorDeep: accent.deep,
    artwork: song.artwork ? artworkUrl(song.artwork, heroPx) : undefined,
    thumbnail: song.artwork
      ? artworkUrl(song.artwork, TRACK_THUMBNAIL_PX)
      : undefined,
    video: song.video,
    colors: colors && {
      background: colors.background,
      primaryText: colors.primaryText,
      secondaryText: colors.secondaryText,
      tertiaryText: colors.tertiaryText,
      isDark: colors.isDark,
    },
    format: audioFormat(song.audioTraits),
  };
};

export { toTrack };
