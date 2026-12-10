import {
  TRACK_FORMAT_ATMOS,
  TRACK_FORMAT_HI_RES_LOSSLESS,
  TRACK_FORMAT_LOSSLESS,
} from "@/constants/track.const";

const audioFormat = (traits: readonly string[]): string | null => {
  if (traits.includes("atmos")) return TRACK_FORMAT_ATMOS;
  if (traits.includes("hi-res-lossless")) return TRACK_FORMAT_HI_RES_LOSSLESS;
  if (traits.includes("lossless")) return TRACK_FORMAT_LOSSLESS;
  return null;
};

export { audioFormat };
