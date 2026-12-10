import { ISLAND_PANEL_ART_RADIUS } from "@/constants/island.const";
import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { StyleSheet } from "react-native";
import Animated from "react-native-reanimated";
import { PlayerBackdrop } from "../player-backdrop";
import { FlipArtwork } from "../ui/flip-artwork";
import { useCoverWindow } from "./hooks/use-cover-window";
import type { ICoverWindow } from "./interface";

const CoverWindowBase: FC<ICoverWindow> = ({
  width,
  height,
  track,
  layout,
  progress,
  isPlaying,
  playing,
  videoUrl,
  colors,
  pageStyle,
  onPalette,
}) => {
  const { coverRadius, windowStyle, clipStyle, liveCoverStyle, stillCoverStyle, look } =
    useCoverWindow({ width, height, layout, progress, isPlaying });

  return (
    <Animated.View pointerEvents="none" style={[styles.origin, { width, height }, windowStyle]}>
      <Animated.View style={[styles.window, { width }, clipStyle]}>
        <Animated.View style={[{ width, height }, liveCoverStyle]}>
          <Animated.View style={[StyleSheet.absoluteFill, pageStyle]} />
          <PlayerBackdrop
            artworkKey={track.artwork ?? track.id}
            imageUrl={track.artwork ?? null}
            videoUrl={videoUrl}
            width={width}
            height={layout.heroHeight}
            paused={!playing}
            look={look}
            fallbackColor={colors.page}
            onPalette={onPalette}
          />
        </Animated.View>
      </Animated.View>
      <Animated.View style={[styles.stillCover, stillCoverStyle]}>
        <FlipArtwork
          id={track.id}
          color={track.color}
          source={track.artwork}
          size={width}
          radius={ISLAND_PANEL_ART_RADIUS}
          animatedRadius={coverRadius}
        />
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  origin: {
    position: "absolute",
    left: 0,
    top: 0,
    transformOrigin: [0, 0, 0],
  },
  window: {
    overflow: "hidden",
    borderCurve: "continuous",
  },
  stillCover: {
    position: "absolute",
    left: 0,
    top: 0,
  },
});

const CoverWindow = registerComponent("CoverWindow", CoverWindowBase);

export { CoverWindow };
