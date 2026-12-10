import {
  PLAYER_BACKDROP_REVEAL,
  PLAYER_BACKDROP_REVEAL_TIMEOUT_MS,
} from "@/constants/components/player-backdrop.const";
import { getCachedPalette } from "@/modules/artwork-backdrop";
import { useCallback, useEffect, useRef } from "react";
import { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";
import type { TLayerReveal, TLayerRevealOptions } from "../interface";

const useLayerReveal = ({
  layerKey,
  imageUrl,
  appear,
  onPalette,
  onShown,
}: TLayerRevealOptions): TLayerReveal => {
  const opacity = useSharedValue<number>(appear ? 0 : 1);
  const revealed = useRef<boolean>(!appear);

  const reveal = useCallback(() => {
    if (revealed.current) return;
    revealed.current = true;
    opacity.set(
      withTiming(1, PLAYER_BACKDROP_REVEAL, (finished) => {
        if (finished) scheduleOnRN(onShown, layerKey);
      }),
    );
  }, [opacity, onShown, layerKey]);

  useEffect(() => {
    if (!appear) return;
    const timer = setTimeout(reveal, PLAYER_BACKDROP_REVEAL_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [appear, reveal]);

  useEffect(() => {
    const cached = getCachedPalette(imageUrl);
    if (!cached) return;
    onPalette(layerKey, cached);
    reveal();
  }, [imageUrl, layerKey, onPalette, reveal]);

  const style = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  return { style, reveal };
};

export { useLayerReveal };
