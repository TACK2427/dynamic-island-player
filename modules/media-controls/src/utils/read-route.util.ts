import { MEDIA_CONTROLS_FALLBACK_ROUTE } from "../constants/media-controls.const";
import { nativeModule } from "../native-module";

const readRoute = () =>
  nativeModule?.getRoute?.() ?? MEDIA_CONTROLS_FALLBACK_ROUTE;

export { readRoute };
