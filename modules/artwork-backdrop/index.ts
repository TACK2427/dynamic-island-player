import { ArtworkBackdropView } from "./src/artwork-backdrop";
import { isArtworkBackdropSupported } from "./src/native-module";
import { getCachedPalette } from "./src/utils/get-cached-palette.util";
import { getCachedVideo } from "./src/utils/get-cached-video.util";
import { prefetchArtwork } from "./src/utils/prefetch-artwork.util";
import { prefetchVideo } from "./src/utils/prefetch-video.util";

export {
  type IArtworkBackdrop,
  type TBackdropLook,
  type TBackdropPalette,
} from "./src/interface";

export {
  ArtworkBackdropView,
  getCachedPalette,
  getCachedVideo,
  isArtworkBackdropSupported,
  prefetchArtwork,
  prefetchVideo,
};
