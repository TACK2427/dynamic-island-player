import { Image } from "expo-image";
import type { FC } from "react";
import { StyleSheet, View } from "react-native";
import {
  ARTWORK_BACKDROP_DEFAULT_COLOR,
  ARTWORK_BACKDROP_DEFAULT_FADE_START,
} from "./constants/artwork-backdrop.const";
import type { TArtworkBackdropFallback } from "./interface";
import { registerComponent } from "./utils/register-component.util";

const ArtworkBackdropFallbackBase: FC<TArtworkBackdropFallback> = ({
  imageUrl,
  fallbackColor,
  fadeStart = ARTWORK_BACKDROP_DEFAULT_FADE_START,
  style,
}) => {
  const color: string =
    typeof fallbackColor === "string" ? fallbackColor : ARTWORK_BACKDROP_DEFAULT_COLOR;
  return (
    <View pointerEvents="none" style={[{ backgroundColor: color }, style]}>
      {!!imageUrl && (
        <Image source={{ uri: imageUrl }} contentFit="cover" style={StyleSheet.absoluteFill} />
      )}
      <View
        style={[
          styles.fade,
          {
            top: `${fadeStart * 100}%`,
            backgroundImage: `linear-gradient(to bottom, transparent, ${color})`,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  fade: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
});

const ArtworkBackdropFallback = registerComponent(
  "ArtworkBackdropFallback",
  ArtworkBackdropFallbackBase,
);

export { ArtworkBackdropFallback };
