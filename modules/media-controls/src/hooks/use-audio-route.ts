import { useEffect, useState } from "react";
import type { TAudioRoute } from "../interface";
import { nativeModule } from "../native-module";
import { readRoute } from "../utils/read-route.util";

const useAudioRoute = (): TAudioRoute => {
  const [route, setRoute] = useState<TAudioRoute>(readRoute);
  useEffect(() => {
    if (typeof nativeModule?.getRoute !== "function") return;
    const subscription = nativeModule.addListener("onRouteChange", setRoute);
    return () => subscription.remove();
  }, []);
  return route;
};

export { useAudioRoute };
