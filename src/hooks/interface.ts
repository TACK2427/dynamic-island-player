import type { TTrack } from "@/constants/interface";
import type { useAnimatedStyle } from "react-native-reanimated";

type TPlayer = {
  track: TTrack;
  upNext: TTrack;
  isPlaying: boolean;
  elapsed: number;
  togglePlay: () => void;
  skipBack: () => void;
  skipForward: () => void;
  seek: (seconds: number) => void;
};

type TPlayerPosition = {
  index: number;
  elapsed: number;
};

type TPlayerAction =
  | { type: "tick"; playlist: readonly TTrack[] }
  | { type: "skip"; by: 1 | -1; playlist: readonly TTrack[] }
  | { type: "seek"; seconds: number; playlist: readonly TTrack[] };

type TAnimatedStyle = ReturnType<typeof useAnimatedStyle>;

export { type TAnimatedStyle, type TPlayer, type TPlayerAction, type TPlayerPosition };
