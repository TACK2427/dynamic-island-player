import type { FC } from "react";
import { processColor, StyleSheet } from "react-native";
import { ArtworkBackdropFallback } from "./artwork-backdrop-fallback";
import type { IArtworkBackdrop } from "./interface";
import { NativeArtworkBackdrop } from "./native-module";
import { registerComponent } from "./utils/register-component.util";

const ArtworkBackdropViewBase: FC<IArtworkBackdrop> = ({
  onPaletteChange,
  fallbackColor,
  animatedProps,
  style,
  ...rest
}) => {
  if (!NativeArtworkBackdrop) {
    return <ArtworkBackdropFallback {...rest} fallbackColor={fallbackColor} style={style} />;
  }
  return (
    <NativeArtworkBackdrop
      {...rest}
      animatedProps={animatedProps}
      style={[styles.passthrough, style]}
      fallbackColor={fallbackColor == null ? undefined : processColor(fallbackColor)}
      onPaletteChange={
        onPaletteChange ? (event) => onPaletteChange(event.nativeEvent) : undefined
      }
    />
  );
};

const styles = StyleSheet.create({
  passthrough: {
    pointerEvents: "none",
  },
});

const ArtworkBackdropView = registerComponent("ArtworkBackdropView", ArtworkBackdropViewBase);

export { ArtworkBackdropView };
