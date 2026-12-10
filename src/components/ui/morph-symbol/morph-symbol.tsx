import { AnimatedMorphGlyph, tintColors } from "@/modules/media-controls";
import { clamp01 } from "@/utils/clamp01.util";
import { registerComponent } from "@/utils/register-component.util";
import { SymbolView } from "expo-symbols";
import type { FC } from "react";
import { useAnimatedProps } from "react-native-reanimated";
import type { IMorphSymbol } from "./interface";

const MorphSymbolBase: FC<IMorphSymbol> = ({
  name,
  size,
  weight,
  islandColor,
  fullColor,
  progress,
  style,
}) => {
  const animatedProps = useAnimatedProps(() => ({ mix: clamp01(progress.get()) }));

  if (!AnimatedMorphGlyph) {
    return (
      <SymbolView name={name} size={size} weight={weight} tintColor={islandColor} style={style} />
    );
  }
  return (
    <AnimatedMorphGlyph
      name={name}
      size={size}
      weight={weight}
      {...tintColors({ islandColor, fullColor })}
      animatedProps={animatedProps}
      style={[{ width: size, height: size }, style]}
    />
  );
};

const MorphSymbol = registerComponent("MorphSymbol", MorphSymbolBase);

export { MorphSymbol };
