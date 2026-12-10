import { clamp01 } from "@/utils/clamp01.util";
import { mix } from "@/utils/mix.util";
import { smoothstep } from "@/utils/smoothstep.util";
import { useAnimatedStyle, useDerivedValue } from "react-native-reanimated";
import type { TPlayerMorph, TPlayerMorphOptions } from "../interface";

const usePlayerMorph = ({
  layout,
  progress,
  stretch,
  palette,
}: TPlayerMorphOptions): TPlayerMorph => {
  const frame = useDerivedValue<number>(
    () => mix(layout.frameHeight, clamp01(progress.get())) + stretch.get(),
  );
  const extras = useDerivedValue<number>(() => smoothstep(0.6, 0.95, progress.get()));
  const extrasStyle = useAnimatedStyle(() => ({ opacity: extras.get() }));
  const pageStyle = useAnimatedStyle(() => ({
    opacity: smoothstep(0.1, 0.7, progress.get()),
    backgroundColor: palette.page.get(),
  }));

  return { frame, extras, extrasStyle, pageStyle };
};

export { usePlayerMorph };
