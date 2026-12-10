import type { TPlayerColors } from "@/constants/interface";
import type { GestureResponderEvent, LayoutChangeEvent } from "react-native";
import type { SharedValue } from "react-native-reanimated";

type TVolumeGrab = {
  x: number;
  value: number;
};

type TVolumeDrag = {
  volume: number;
  value: SharedValue<number>;
  active: SharedValue<number>;
  onLayout: (event: LayoutChangeEvent) => void;
  onGrant: (event: GestureResponderEvent) => void;
  onMove: (event: GestureResponderEvent) => void;
  onRelease: () => void;
};

interface IVolumeBar {
  colors: TPlayerColors;
  visible: boolean;
}

export { type IVolumeBar, type TVolumeDrag, type TVolumeGrab };
