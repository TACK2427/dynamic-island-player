import type { ComponentType } from "react";
import type { INativeArtworkBackdrop, TArtworkBackdropModule } from "./interface";

const nativeModule: TArtworkBackdropModule | null = null;

const NativeArtworkBackdrop: ComponentType<INativeArtworkBackdrop> | null = null;

const isArtworkBackdropSupported: boolean = false;

export { isArtworkBackdropSupported, NativeArtworkBackdrop, nativeModule };
