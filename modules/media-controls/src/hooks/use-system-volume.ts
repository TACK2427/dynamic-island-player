import { useEffect, useState } from "react";
import { nativeModule } from "../native-module";
import { getSystemVolume } from "../utils/system-volume.util";

const useSystemVolume = (): number => {
  const [volume, setVolume] = useState<number>(getSystemVolume);
  useEffect(() => {
    if (!nativeModule) return;
    const subscription = nativeModule.addListener("onVolumeChange", (event) =>
      setVolume(event.volume),
    );
    return () => subscription.remove();
  }, []);
  return volume;
};

export { useSystemVolume };
