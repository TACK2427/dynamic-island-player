import {
  ARTWORK_PLACEHOLDER_GLYPH_SHARE,
  ARTWORK_PLACEHOLDER_SYMBOL,
  ARTWORK_PLACEHOLDER_TINT,
} from "@/constants/components/artwork.const";
import { PALETTE_ISLAND } from "@/constants/palette.const";
import { registerComponent } from "@/utils/register-component.util";
import { Image } from "expo-image";
import { SymbolView } from "expo-symbols";
import type { FC } from "react";
import { StyleSheet, View } from "react-native";
import type { IArtwork } from "./interface";

const ArtworkBase: FC<IArtwork> = ({ size, radius, source, color }) => {
  const frame = { width: size, height: size, borderRadius: radius };

  if (source) {
    return (
      <Image
        source={source}
        style={[styles.base, frame, color != null && { backgroundColor: color }]}
        contentFit="cover"
        transition={0}
      />
    );
  }

  return (
    <View
      style={[
        styles.base,
        styles.placeholder,
        frame,
        color != null && { backgroundColor: color },
      ]}
    >
      <SymbolView
        name={ARTWORK_PLACEHOLDER_SYMBOL}
        size={size * ARTWORK_PLACEHOLDER_GLYPH_SHARE}
        tintColor={ARTWORK_PLACEHOLDER_TINT}
        weight="semibold"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    borderCurve: "continuous",
    overflow: "hidden",
  },
  placeholder: {
    backgroundColor: PALETTE_ISLAND.accent,
    alignItems: "center",
    justifyContent: "center",
  },
});

const Artwork = registerComponent("Artwork", ArtworkBase);

export { Artwork };
