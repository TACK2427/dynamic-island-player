import { AnimatedNumericText } from "@/modules/media-controls";
import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { useAnimatedProps } from "react-native-reanimated";
import type { IMarqueeRollCopy } from "./interface";

const MarqueeRollCopyBase: FC<IMarqueeRollCopy> = ({ text, roll, lineHeight, style }) => {
  const animatedProps = useAnimatedProps(() => ({ textColor: roll.color.get() }));

  if (!AnimatedNumericText) return null;
  return (
    <AnimatedNumericText
      text={text}
      fontSize={roll.fontSize}
      weight={roll.weight}
      align="left"
      tabular={false}
      animatedProps={animatedProps}
      style={[{ height: lineHeight }, style]}
    />
  );
};

const MarqueeRollCopy = registerComponent("MarqueeRollCopy", MarqueeRollCopyBase);

export { MarqueeRollCopy };
