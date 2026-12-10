import {
  ISLAND_COMPACT_ART_INSET,
  ISLAND_COMPACT_ART_RADIUS,
  ISLAND_COMPACT_ART_SIZE,
  ISLAND_COMPACT_WAVE_HEIGHT,
  ISLAND_COMPACT_WAVE_INSET,
} from "@/constants/island.const";
import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { StyleSheet, View } from "react-native";
import { Artwork } from "../ui/artwork";
import { BlurLayer } from "../ui/blur-layer";
import { Waveform } from "../ui/waveform";
import type { ICompactContent } from "./interface";

const CompactContentBase: FC<ICompactContent> = ({
  track,
  playing,
  size,
  blur,
  opacity,
}) => (
  <BlurLayer
    blur={blur}
    opacity={opacity}
    style={[styles.layer, { width: size.width, marginLeft: -size.width / 2 }]}
    pointerEvents="none"
  >
    <View style={[styles.row, { height: size.height }]}>
      <View style={styles.art}>
        <Artwork
          size={ISLAND_COMPACT_ART_SIZE}
          radius={ISLAND_COMPACT_ART_RADIUS}
          color={track.color}
          source={track.thumbnail}
        />
      </View>
      <View style={styles.wave}>
        <Waveform
          playing={playing}
          height={ISLAND_COMPACT_WAVE_HEIGHT}
          color={track.color}
          colorEnd={track.colorDeep}
        />
      </View>
    </View>
  </BlurLayer>
);

const styles = StyleSheet.create({
  layer: {
    position: "absolute",
    top: 0,
    left: "50%",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  art: {
    marginLeft: ISLAND_COMPACT_ART_INSET,
  },
  wave: {
    marginRight: ISLAND_COMPACT_WAVE_INSET,
  },
});

const CompactContent = registerComponent("CompactContent", CompactContentBase);

export { CompactContent };
