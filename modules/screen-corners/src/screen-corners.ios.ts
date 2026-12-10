import { requireOptionalNativeModule } from "expo";
import {
  SCREEN_CORNERS_FALLBACK_RADIUS,
  SCREEN_CORNERS_MODULE_NAME,
} from "./constants/screen-corners.const";
import type { TScreenCornersModule } from "./interface";
const nativeModule: TScreenCornersModule | null =
  requireOptionalNativeModule<TScreenCornersModule>(SCREEN_CORNERS_MODULE_NAME);

const displayCornerRadius: number =
  nativeModule?.displayCornerRadius ?? SCREEN_CORNERS_FALLBACK_RADIUS;

export { displayCornerRadius };
