import { clamp01 } from "@/utils/clamp01.util";
import { mix } from "@/utils/mix.util";
import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { StyleSheet } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import { GlassActions } from "./glass-actions";
import type { IPlayerActions } from "./interface";

const PlayerActionsBase: FC<IPlayerActions> = ({
  layout,
  progress,
  extras,
  live,
  colors,
  favorite,
  onFavorite,
  arrival,
}) => {
  const { text, actions } = layout;

  const actionsStyle = useAnimatedStyle(() => {
    const t: number = clamp01(progress.get());
    const centerY: number = mix(text.y, t) + (text.height * mix(text.scale, t)) / 2;
    return {
      opacity: extras.get(),
      transform: [{ translateY: centerY - actions.y }],
    };
  });

  return (
    <Animated.View
      pointerEvents={live ? "box-none" : "none"}
      style={[
        styles.origin,
        { left: actions.x[0] - actions.size / 2, top: actions.y - actions.size / 2 },
        actionsStyle,
      ]}
    >
      <GlassActions
        size={actions.size}
        gap={actions.x[1] - actions.x[0] - actions.size}
        colors={colors}
        visibility={extras}
        favorite={favorite}
        onFavorite={onFavorite}
        starArrival={arrival}
      />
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
});

const PlayerActions = registerComponent("PlayerActions", PlayerActionsBase);

export { PlayerActions };
