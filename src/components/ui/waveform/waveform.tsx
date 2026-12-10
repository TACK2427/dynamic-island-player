import {
  WAVEFORM_BANDS,
  WAVEFORM_BAR_GAP,
  WAVEFORM_DEFAULT_HEIGHT,
  WAVEFORM_MAX_HEIGHT_RATIO,
} from "@/constants/components/waveform.const";
import { PALETTE_ISLAND } from "@/constants/palette.const";
import { mixHex } from "@/utils/mix-hex.util";
import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { StyleSheet, View } from "react-native";
import { useSpectrum } from "./hooks/use-spectrum";
import type { IWaveform } from "./interface";
import { WaveformBar } from "./waveform-bar";

const WaveformBase: FC<IWaveform> = ({
  playing,
  height = WAVEFORM_DEFAULT_HEIGHT,
  color = PALETTE_ISLAND.accent,
  colorEnd = color,
}) => {
  const levels = useSpectrum(playing);
  const maxHeight: number = height * WAVEFORM_MAX_HEIGHT_RATIO;

  return (
    <View style={[styles.row, { height }]}>
      {WAVEFORM_BANDS.map((_, index) => (
        <WaveformBar
          key={index}
          levels={levels}
          index={index}
          maxHeight={maxHeight}
          color={mixHex(color, colorEnd, index / (WAVEFORM_BANDS.length - 1))}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: WAVEFORM_BAR_GAP,
  },
});

const Waveform = registerComponent("Waveform", WaveformBase);

export { Waveform };
