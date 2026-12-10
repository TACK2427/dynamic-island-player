import {
  GLASS_DISC_GLYPH_SHARE,
  GLASS_DISC_HIT_SLOP,
  GLASS_DISC_TINT_ALPHA,
} from "@/constants/components/glass-disc.const";
import { GLASS_SUPPORTED } from "@/constants/glass.const";
import { useFadingGlass } from "@/hooks/use-fading-glass";
import { registerComponent } from "@/utils/register-component.util";
import { withAlpha } from "@/utils/with-alpha.util";
import { SymbolView } from "expo-symbols";
import type { FC } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import { AnimatedGlassView } from "../animated-glass-view";
import type { IGlassDisc } from "./interface";

const GlassDiscBase: FC<IGlassDisc> = ({
  icon,
  label,
  size,
  colors,
  visibility,
  glyphOpacity,
  onPress,
}) => {
  const animatedProps = useFadingGlass(visibility);
  const glyphStyle = useAnimatedStyle(() => ({
    opacity: glyphOpacity ? glyphOpacity.get() : 1,
  }));

  const frame = { width: size, height: size, borderRadius: size / 2 };
  const glyph = (
    <Animated.View style={glyphStyle}>
      <SymbolView
        name={icon}
        size={size * GLASS_DISC_GLYPH_SHARE}
        weight="semibold"
        tintColor={colors.ink}
      />
    </Animated.View>
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={GLASS_DISC_HIT_SLOP}
      onPress={onPress}
    >
      {GLASS_SUPPORTED ? (
        <AnimatedGlassView
          animatedProps={animatedProps}
          colorScheme={colors.scheme}
          tintColor={withAlpha(colors.page, GLASS_DISC_TINT_ALPHA)}
          isInteractive
          style={[styles.center, frame, styles.borderless]}
        >
          {glyph}
        </AnimatedGlassView>
      ) : (
        <View style={[styles.center, frame, { backgroundColor: colors.highlight }]}>{glyph}</View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  borderless: {
    borderWidth: 0,
  },
});

const GlassDisc = registerComponent("GlassDisc", GlassDiscBase);

export { GlassDisc };
