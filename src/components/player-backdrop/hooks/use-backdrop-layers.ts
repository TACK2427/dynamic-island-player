import { useCallback, useState } from "react";
import type { TBackdropLayer, TBackdropLayers, TBackdropLayersOptions } from "../interface";

const useBackdropLayers = ({
  artworkKey,
  imageUrl,
  videoUrl,
  fallbackColor,
}: TBackdropLayersOptions): TBackdropLayers => {
  const [layers, setLayers] = useState<TBackdropLayer[]>(() => [
    { key: artworkKey, imageUrl, videoUrl, fallbackColor, appear: false },
  ]);

  const current: TBackdropLayer = layers[layers.length - 1];
  if (current.key !== artworkKey) {
    setLayers((previous) => [
      ...previous.filter((layer) => layer.key !== artworkKey),
      { key: artworkKey, imageUrl, videoUrl, fallbackColor, appear: true },
    ]);
  }

  const dropBeneath = useCallback(
    (key: string) =>
      setLayers((previous) => {
        const at: number = previous.findIndex((layer) => layer.key === key);
        return at > 0 ? previous.slice(at) : previous;
      }),
    [],
  );

  return { layers, dropBeneath };
};

export { useBackdropLayers };
