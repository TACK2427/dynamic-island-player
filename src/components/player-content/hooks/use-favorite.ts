import { useState } from "react";
import type { TFavorite } from "../interface";

const useFavorite = (trackId: string): TFavorite => {
  const [favorites, setFavorites] = useState<ReadonlySet<string>>(() => new Set());

  const toggleFavorite = () =>
    setFavorites((previous) => {
      const next = new Set(previous);
      if (!next.delete(trackId)) next.add(trackId);
      return next;
    });

  return { favorite: favorites.has(trackId), toggleFavorite };
};

export { useFavorite };
