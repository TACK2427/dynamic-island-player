import { DYNAMIC_ISLAND_PALETTE_WAIT_MS } from "@/constants/components/dynamic-island.const";
import type { TPlayerColors, TTrack } from "@/constants/interface";
import {
  getCachedPalette,
  isArtworkBackdropSupported,
  type TBackdropPalette,
} from "@/modules/artwork-backdrop";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { TIslandPalette, TSampledPalette } from "../interface";
import { playerColors } from "../utils/player-colors.util";
import { usePaletteValues } from "./use-palette-values";

const useIslandPalette = (track: TTrack): TIslandPalette => {
  const artworkKey: string = track.artwork ?? track.id;
  const [sampled, setSampled] = useState<TSampledPalette | null>(null);
  const [waitedOut, setWaitedOut] = useState<string | null>(null);

  const onPalette = useCallback((key: string, palette: TBackdropPalette) => {
    setSampled((previous) =>
      previous?.key === key && previous.palette.background === palette.background
        ? previous
        : { key, palette },
    );
  }, []);

  const current = useMemo(
    () => (sampled?.key === artworkKey ? sampled.palette : getCachedPalette(track.artwork)),
    [sampled, artworkKey, track.artwork],
  );

  const waiting: boolean = current == null;
  useEffect(() => {
    if (!waiting) return;
    const timer = setTimeout(() => setWaitedOut(artworkKey), DYNAMIC_ISLAND_PALETTE_WAIT_MS);
    return () => clearTimeout(timer);
  }, [waiting, artworkKey]);

  const held =
    isArtworkBackdropSupported && waitedOut !== artworkKey ? sampled?.palette : undefined;
  const colors = useMemo<TPlayerColors>(
    () => playerColors(current ?? held ?? track.colors),
    [current, held, track.colors],
  );
  const palette = usePaletteValues(colors);

  return { colors, palette, onPalette };
};

export { useIslandPalette };
