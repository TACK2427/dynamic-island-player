import type { TPlayerColors } from "@/constants/interface";
import type { DerivedValue } from "react-native-reanimated";

interface IRouteCapsule {
  colors: TPlayerColors;
  visibility: DerivedValue<number>;
  deviceArrival?: DerivedValue<number>;
}

export { type IRouteCapsule };
