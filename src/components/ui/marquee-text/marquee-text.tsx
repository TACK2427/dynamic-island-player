import { MARQUEE_TEXT_LINE_HEIGHT_RATIO } from "@/constants/components/marquee-text.const";
import { AnimatedFadeMask } from "@/modules/fade-mask";
import { AnimatedNumericText } from "@/modules/media-controls";
import { registerComponent } from "@/utils/register-component.util";
import type { FC, ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";
import { useMarquee } from "./hooks/use-marquee";
import type { IMarqueeText } from "./interface";
import { MarqueeRollCopy } from "./marquee-roll-copy";

const MarqueeTextBase: FC<IMarqueeText> = ({ children, style, colorStyle, scale = 1, roll }) => {
  const {
    overflows,
    travel,
    gap,
    fadeWidth,
    textWidth,
    setBoxWidth,
    setTextWidth,
    scroll,
    fades,
  } = useMarquee(children, scale);

  let content: ReactNode;
  if (roll && AnimatedNumericText) {
    const lineHeight: number =
      StyleSheet.flatten(style)?.lineHeight ?? roll.fontSize * MARQUEE_TEXT_LINE_HEIGHT_RATIO;
    content = (
      <Animated.View style={[styles.row, overflows && { width: travel + textWidth }, scroll]}>
        <MarqueeRollCopy
          text={children}
          roll={roll}
          lineHeight={lineHeight}
          style={overflows ? { width: textWidth } : styles.fill}
        />
        {overflows ? (
          <View accessibilityElementsHidden importantForAccessibility="no">
            <MarqueeRollCopy
              text={children}
              roll={roll}
              lineHeight={lineHeight}
              style={{ width: textWidth, marginLeft: gap }}
            />
          </View>
        ) : null}
      </Animated.View>
    );
  } else if (overflows) {
    content = (
      <Animated.View style={[styles.row, { width: travel + textWidth }, scroll]}>
        <Animated.Text style={[style, colorStyle, { width: textWidth }]}>{children}</Animated.Text>
        <Animated.Text
          style={[style, colorStyle, { width: textWidth, marginLeft: gap }]}
          accessibilityElementsHidden
          importantForAccessibility="no"
        >
          {children}
        </Animated.Text>
      </Animated.View>
    );
  } else {
    content = (
      <Animated.Text style={[style, colorStyle]} numberOfLines={1}>
        {children}
      </Animated.Text>
    );
  }

  return (
    <AnimatedFadeMask
      animatedProps={fades}
      style={[styles.clip, { marginHorizontal: -fadeWidth, paddingHorizontal: fadeWidth }]}
      onLayout={(event) => setBoxWidth(event.nativeEvent.layout.width - fadeWidth * 2)}
    >
      <View style={styles.measure} pointerEvents="none">
        <Text
          style={[style, styles.measureText]}
          onLayout={(event) => setTextWidth(event.nativeEvent.layout.width)}
        >
          {children}
        </Text>
      </View>
      {content}
    </AnimatedFadeMask>
  );
};

const styles = StyleSheet.create({
  clip: {
    overflow: "hidden",
  },
  fill: {
    flex: 1,
  },
  measure: {
    position: "absolute",
    left: 0,
    top: 0,
    width: 4000,
    opacity: 0,
  },
  measureText: {
    alignSelf: "flex-start",
  },
  row: {
    flexDirection: "row",
  },
});

const MarqueeText = registerComponent("MarqueeText", MarqueeTextBase);

export { MarqueeText };
