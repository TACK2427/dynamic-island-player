import { nativeModule } from "../native-module";

const prefetchVideo = (url: string): Promise<string | null> => {
  if (!nativeModule?.isSupported) return Promise.resolve(null);
  return Promise.resolve(nativeModule.prefetchVideo(url)).then(
    (path) => path ?? null,
    () => null,
  );
};

export { prefetchVideo };
