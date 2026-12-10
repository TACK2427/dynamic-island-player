import { registerComponent } from "@/utils/register-component.util";
import { GlassView } from "expo-glass-effect";
import Animated from "react-native-reanimated";

const AnimatedGlassView = registerComponent(
  "AnimatedGlassView",
  Animated.createAnimatedComponent(GlassView),
);

export { AnimatedGlassView };
