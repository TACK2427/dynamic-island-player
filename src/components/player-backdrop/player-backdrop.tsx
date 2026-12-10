import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { BackdropLayer } from "./backdrop-layer";
import { useBackdropLayers } from "./hooks/use-backdrop-layers";
import type { IPlayerBackdrop } from "./interface";

const PlayerBackdropBase: FC<IPlayerBackdrop> = ({
  artworkKey,
  imageUrl,
  videoUrl,
  width,
  height,
  paused,
  look,
  fallbackColor,
  onPalette,
}) => {
  const { layers, dropBeneath } = useBackdropLayers({
    artworkKey,
    imageUrl,
    videoUrl,
    fallbackColor,
  });

  return (
    <>
      {layers.map((layer) => {
        const live: boolean = layer.key === artworkKey;
        return (
          <BackdropLayer
            key={layer.key}
            layerKey={layer.key}
            imageUrl={live ? imageUrl : layer.imageUrl}
            videoUrl={live ? videoUrl : layer.videoUrl}
            fallbackColor={layer.fallbackColor}
            appear={layer.appear}
            width={width}
            height={height}
            paused={paused || !live}
            look={look}
            onPalette={onPalette}
            onShown={dropBeneath}
          />
        );
      })}
    </>
  );
};

const PlayerBackdrop = registerComponent("PlayerBackdrop", PlayerBackdropBase);

export { PlayerBackdrop };
