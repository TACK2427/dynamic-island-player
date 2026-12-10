import {
  APPLE_MUSIC_CDN_TOLERANCE,
  APPLE_MUSIC_CDN_WIDTHS,
} from "@/constants/apple-music.const";

const cdnWidth = (px: number): number => {
  const width: number = Math.round(px);
  return (
    APPLE_MUSIC_CDN_WIDTHS.find(
      (standard) => standard >= width * APPLE_MUSIC_CDN_TOLERANCE,
    ) ?? APPLE_MUSIC_CDN_WIDTHS[APPLE_MUSIC_CDN_WIDTHS.length - 1]
  );
};

export { cdnWidth };
