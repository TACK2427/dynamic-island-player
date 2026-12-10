import { MEDIA_CONTROLS_FALLBACK_VOLUME } from "../constants/media-controls.const";
import { nativeModule } from "../native-module";

const getSystemVolume = (): number =>
  nativeModule?.getVolume() ?? MEDIA_CONTROLS_FALLBACK_VOLUME;

const setSystemVolume = <T extends number>(volume: T) => {
  void nativeModule?.setVolume(Math.min(Math.max(volume, 0), 1));
};

export { getSystemVolume, setSystemVolume };
