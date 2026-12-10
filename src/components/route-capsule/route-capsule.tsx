import {
  ROUTE_CAPSULE_BOX_WIDTH,
  ROUTE_CAPSULE_DIVIDER_ALPHA,
  ROUTE_CAPSULE_HEIGHT,
  ROUTE_CAPSULE_HOMEPOD_SIZE,
  ROUTE_CAPSULE_LABEL_BELOW,
  ROUTE_CAPSULE_LABEL_LINE,
  ROUTE_CAPSULE_LABEL_SIZE,
  ROUTE_CAPSULE_SHAREPLAY_LABEL,
  ROUTE_CAPSULE_SHAREPLAY_SIZE,
  ROUTE_CAPSULE_WIDTH,
} from "@/constants/components/route-capsule.const";
import { GLASS_SUPPORTED } from "@/constants/glass.const";
import { useFadingGlass } from "@/hooks/use-fading-glass";
import { AirPlayButton, useAudioRoute } from "@/modules/media-controls";
import { glassTint } from "@/utils/glass-tint.util";
import { registerComponent } from "@/utils/register-component.util";
import { withAlpha } from "@/utils/with-alpha.util";
import { SymbolView } from "expo-symbols";
import type { FC } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import { AnimatedGlassView } from "../ui/animated-glass-view";
import type { IRouteCapsule } from "./interface";
import { routeLabel } from "./utils/route-label.util";

const RouteCapsuleBase: FC<IRouteCapsule> = ({ colors, visibility, deviceArrival }) => {
  const route = useAudioRoute();
  const animatedProps = useFadingGlass(visibility);
  const deviceStyle = useAnimatedStyle(() => ({
    opacity: deviceArrival ? deviceArrival.get() : 1,
  }));
  const label: string = routeLabel(route);

  const segments = (
    <>
      <View style={styles.segment}>
        <Animated.View style={deviceStyle}>
          <SymbolView
            name="homepod.mini.fill"
            type="hierarchical"
            size={ROUTE_CAPSULE_HOMEPOD_SIZE}
            tintColor={colors.sub}
          />
        </Animated.View>
        <AirPlayButton
          tintColor="transparent"
          activeTintColor="transparent"
          style={StyleSheet.absoluteFill}
        />
      </View>
      <View
        style={[
          styles.divider,
          { backgroundColor: withAlpha(colors.page, ROUTE_CAPSULE_DIVIDER_ALPHA) },
        ]}
        pointerEvents="none"
      />
      <Pressable
        style={styles.segment}
        accessibilityRole="button"
        accessibilityLabel={ROUTE_CAPSULE_SHAREPLAY_LABEL}
      >
        <SymbolView
          name="shareplay"
          type="hierarchical"
          size={ROUTE_CAPSULE_SHAREPLAY_SIZE}
          tintColor={colors.sub}
        />
      </Pressable>
    </>
  );

  return (
    <View style={styles.box} pointerEvents="box-none">
      {GLASS_SUPPORTED ? (
        <AnimatedGlassView
          animatedProps={animatedProps}
          colorScheme={colors.scheme}
          tintColor={glassTint(colors)}
          isInteractive
          style={styles.capsule}
        >
          {segments}
        </AnimatedGlassView>
      ) : (
        <View style={[styles.capsule, { backgroundColor: colors.highlight }]}>{segments}</View>
      )}
      <Text
        style={[styles.label, { color: colors.sub }]}
        numberOfLines={1}
        accessibilityLabel={`Playing on ${label}`}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    width: ROUTE_CAPSULE_BOX_WIDTH,
    alignItems: "center",
  },
  capsule: {
    width: ROUTE_CAPSULE_WIDTH,
    height: ROUTE_CAPSULE_HEIGHT,
    borderRadius: ROUTE_CAPSULE_HEIGHT / 2,
    borderWidth: 0,
    flexDirection: "row",
    alignItems: "stretch",
  },
  segment: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  divider: {
    width: StyleSheet.hairlineWidth * 2,
  },
  label: {
    marginTop:
      ROUTE_CAPSULE_HEIGHT / 2 +
      ROUTE_CAPSULE_LABEL_BELOW -
      ROUTE_CAPSULE_LABEL_LINE / 2 -
      ROUTE_CAPSULE_HEIGHT,
    maxWidth: ROUTE_CAPSULE_BOX_WIDTH,
    height: ROUTE_CAPSULE_LABEL_LINE,
    lineHeight: ROUTE_CAPSULE_LABEL_LINE,
    fontSize: ROUTE_CAPSULE_LABEL_SIZE,
    fontWeight: "600",
    textAlign: "center",
  },
});

const RouteCapsule = registerComponent("RouteCapsule", RouteCapsuleBase);

export { RouteCapsule };
