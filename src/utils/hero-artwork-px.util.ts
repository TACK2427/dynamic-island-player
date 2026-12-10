import { PLAYER_HERO_SHARE } from "@/constants/player.const";
import { cdnWidth } from "@/providers/apple-music";
import { Dimensions, PixelRatio } from "react-native";

const heroArtworkPx = (): number => {
  const { width, height } = Dimensions.get("screen");
  return cdnWidth(Math.max(width, height) * PLAYER_HERO_SHARE * PixelRatio.get());
};

export { heroArtworkPx };
