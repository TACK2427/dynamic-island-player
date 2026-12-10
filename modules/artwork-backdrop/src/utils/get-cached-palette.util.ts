import type { TBackdropPalette } from "../interface";
import { nativeModule } from "../native-module";

const getCachedPalette = (url: string | null | undefined): TBackdropPalette | null => {
  if (!url || !nativeModule?.isSupported) return null;
  return nativeModule.getCachedPalette(url) ?? null;
};

export { getCachedPalette };
