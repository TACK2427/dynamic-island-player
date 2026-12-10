import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { StyleSheet } from "react-native";
import { PlayerContent } from "../player-content";
import { BlurLayer } from "../ui/blur-layer";
import { useIslandPalette } from "./hooks/use-island-palette";
import type { IExpandedContent } from "./interface";

const ExpandedContentBase: FC<IExpandedContent> = ({
  player,
  layout,
  screen,
  motion,
  gesture,
  animatedStyle,
}) => {
  const { track } = player;
  const { expanded, live, progress, stretch, expandedBlur, expandedOpacity } = motion;
  const { colors, palette, onPalette } = useIslandPalette(track);

  return (
    <BlurLayer
      blur={expandedBlur}
      opacity={expandedOpacity}
      style={[
        styles.layer,
        { width: screen.width, height: screen.height, marginLeft: -screen.width / 2 },
      ]}
      animatedStyle={animatedStyle}
      pointerEvents={expanded ? "box-none" : "none"}
    >
      <PlayerContent
        width={screen.width}
        height={screen.height}
        player={player}
        layout={layout}
        progress={progress}
        stretch={stretch}
        gesture={gesture}
        colors={colors}
        palette={palette}
        playing={expanded}
        live={live}
        videoUrl={track.video ?? null}
        onPalette={onPalette}
      />
    </BlurLayer>
  );
};

const styles = StyleSheet.create({
  layer: {
    position: "absolute",
    top: 0,
    left: "50%",
    transformOrigin: "top",
  },
});

const ExpandedContent = registerComponent("ExpandedContent", ExpandedContentBase);

export { ExpandedContent };
