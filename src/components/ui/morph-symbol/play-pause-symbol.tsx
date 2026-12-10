import { AnimatedPlayPauseGlyph, tintColors } from "@/modules/media-controls";
import { clamp01 } from "@/utils/clamp01.util";
import { registerComponent } from "@/utils/register-component.util";
import { SymbolView } from "expo-symbols";
import type { FC } from "react";
import { useAnimatedProps } from "react-native-reanimated";
import type { IPlayPauseSymbol } from "./interface";

const PlayPauseSymbolBase: FC<IPlayPauseSymbol> = ({
  playing,
  size,
  weight,
  islandColor,
  fullColor,
  progress,
}) => {
  const animatedProps = useAnimatedProps(() => ({ mix: clamp01(progress.get()) }));

  if (!AnimatedPlayPauseGlyph) {
    return (
      <SymbolView
        name={playing ? "pause.fill" : "play.fill"}
        size={size}
        weight={weight}
        tintColor={islandColor}
      />
    );
  }
  return (
    <AnimatedPlayPauseGlyph
      playing={playing}
      size={size}
      weight={weight}
      {...tintColors({ islandColor, fullColor })}
      animatedProps={animatedProps}
      style={{ width: size * 1.2, height: size * 1.2 }}
    />
  );
};

const PlayPauseSymbol = registerComponent("PlayPauseSymbol", PlayPauseSymbolBase);

export { PlayPauseSymbol };
