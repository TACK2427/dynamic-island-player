import type { TBackdropPalette } from "../interface";
import { nativeModule } from "../native-module";

const prefetchArtwork = (url: string, heroAspect: number): Promise<TBackdropPalette | null> => {
  if (!nativeModule?.isSupported) return Promise.resolve(null);
  return Promise.resolve(nativeModule.prefetchArtwork(url, heroAspect)).then(
    (palette) => palette ?? null,
    () => null,
  );
};

export { prefetchArtwork };
