import { PLAYER_BACKDROP_STATIC_LOOK } from "@/constants/components/player-backdrop.const";
import { ArtworkBackdropView } from "@/modules/artwork-backdrop";
import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { StyleSheet } from "react-native";
import Animated from "react-native-reanimated";
import { useLayerReveal } from "./hooks/use-layer-reveal";
import type { IBackdropLayer } from "./interface";

const BackdropLayerBase: FC<IBackdropLayer> = ({
  layerKey,
  imageUrl,
  videoUrl,
  fallbackColor,
  appear,
  width,
  height,
  paused,
  look,
  onPalette,
  onShown,
}) => {
  const { style, reveal } = useLayerReveal({ layerKey, imageUrl, appear, onPalette, onShown });

  return (
    <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, style]}>
      <ArtworkBackdropView
        {...PLAYER_BACKDROP_STATIC_LOOK}
        animatedProps={look}
        style={{ width, height }}
        imageUrl={imageUrl}
        videoUrl={videoUrl}
        paused={paused}
        fallbackColor={fallbackColor}
        onPaletteChange={(palette) => {
          onPalette(layerKey, palette);
          reveal();
        }}
      />
    </Animated.View>
  );
};

const BackdropLayer = registerComponent("BackdropLayer", BackdropLayerBase);

export { BackdropLayer };
