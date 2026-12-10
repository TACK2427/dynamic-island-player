import { GLASS_MIN_VISIBILITY } from "@/constants/glass.const";
import type { GlassViewProps } from "expo-glass-effect";
import { useAnimatedProps, type DerivedValue } from "react-native-reanimated";

const useFadingGlass = (visibility: DerivedValue<number>): Partial<GlassViewProps> =>
  useAnimatedProps<GlassViewProps>(() => ({
    glassEffectStyle: visibility.get() > GLASS_MIN_VISIBILITY ? "regular" : "none",
  }));

export { useFadingGlass };
