import { nativeModule } from "../native-module";

const getCachedVideo = (url: string | null | undefined): string | null => {
  if (!url || !nativeModule?.isSupported) return null;
  return nativeModule.getCachedVideo(url) ?? null;
};

export { getCachedVideo };
