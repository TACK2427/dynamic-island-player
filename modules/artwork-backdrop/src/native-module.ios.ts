import { requireNativeView, requireOptionalNativeModule } from "expo";
import type { ComponentType } from "react";
import Animated from "react-native-reanimated";
import {
  ARTWORK_BACKDROP_MODULE_NAME,
  ARTWORK_BACKDROP_VIEW_NAME,
} from "./constants/artwork-backdrop.const";
import type { INativeArtworkBackdrop, TArtworkBackdropModule } from "./interface";

const nativeModule: TArtworkBackdropModule | null =
  requireOptionalNativeModule<TArtworkBackdropModule>(ARTWORK_BACKDROP_MODULE_NAME);

const NativeArtworkBackdrop: ComponentType<INativeArtworkBackdrop> | null =
  nativeModule?.isSupported
    ? (Animated.createAnimatedComponent(
        requireNativeView<INativeArtworkBackdrop>(
          ARTWORK_BACKDROP_MODULE_NAME,
          ARTWORK_BACKDROP_VIEW_NAME,
        ),
      ) as unknown as ComponentType<INativeArtworkBackdrop>)
    : null;

const isArtworkBackdropSupported: boolean = NativeArtworkBackdrop != null;

export { isArtworkBackdropSupported, NativeArtworkBackdrop, nativeModule };
