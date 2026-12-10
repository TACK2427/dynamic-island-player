import type { ImageSource } from "expo-image";

type TArtworkSource = ImageSource | number | string;

interface IArtwork {
  size: number;
  radius: number;
  source?: TArtworkSource;
  color?: string;
}

export { type IArtwork, type TArtworkSource };
