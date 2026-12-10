import {
  PLAYER_CONTENT_ARTIST_LINE,
  PLAYER_CONTENT_TITLE_LINE,
  PLAYER_CONTENT_TITLE_SIZE,
} from "@/constants/components/player-content.const";
import { PLAYER_TEXT_SCALE } from "@/constants/player.const";
import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { StyleSheet } from "react-native";
import Animated from "react-native-reanimated";
import { MarqueeText } from "../ui/marquee-text";
import { MotionBlur } from "../ui/motion-blur";
import { useTitleMotion } from "./hooks/use-title-motion";
import type { IPlayerTitle } from "./interface";

const PlayerTitleBase: FC<IPlayerTitle> = ({ title, artist, layout, progress, palette }) => {
  const { text } = layout;
  const { textStyle, titleFadeStyle, titleBlur, titleColor, artistColor, titleInk, artistInk } =
    useTitleMotion(text, progress, palette);

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.origin, { width: text.width }, textStyle, titleFadeStyle]}
    >
      <MotionBlur blur={titleBlur}>
        <MarqueeText
          style={styles.title}
          colorStyle={titleColor}
          scale={PLAYER_TEXT_SCALE}
          roll={{ fontSize: styles.title.fontSize, weight: "semibold", color: titleInk }}
        >
          {title}
        </MarqueeText>
        <MarqueeText
          style={styles.artist}
          colorStyle={artistColor}
          scale={PLAYER_TEXT_SCALE}
          roll={{ fontSize: styles.artist.fontSize, weight: "regular", color: artistInk }}
        >
          {artist}
        </MarqueeText>
      </MotionBlur>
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
  title: {
    fontSize: PLAYER_CONTENT_TITLE_SIZE,
    lineHeight: PLAYER_CONTENT_TITLE_LINE,
    fontWeight: "600",
  },
  artist: {
    fontSize: PLAYER_CONTENT_TITLE_SIZE,
    lineHeight: PLAYER_CONTENT_ARTIST_LINE,
    fontWeight: "400",
  },
});

const PlayerTitle = registerComponent("PlayerTitle", PlayerTitleBase);

export { PlayerTitle };
