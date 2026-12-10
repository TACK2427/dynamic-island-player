import type { TAppleArtwork } from "../interface";

const artworkUrl = (
  artwork: Pick<TAppleArtwork, "template" | "width" | "height">,
  width: number,
  height: number = Math.round((width * artwork.height) / artwork.width),
): string =>
  artwork.template
    .replace("{w}", String(Math.round(width)))
    .replace("{h}", String(Math.round(height)))
    .replace("{c}", "bb")
    .replace("{f}", "jpg");

export { artworkUrl };
