import {
  PLAYER_CONTENT_FLIGHT_BLUR,
  PLAYER_CONTENT_FLIGHT_HANDOFF,
  PLAYER_CONTENT_FLIGHT_LAND,
  PLAYER_CONTENT_FLIGHT_START,
  PLAYER_CONTENT_FLIGHT_TINT,
} from "@/constants/components/player-content.const";
import { clamp01 } from "@/utils/clamp01.util";
import { smoothstep } from "@/utils/smoothstep.util";
import { useDerivedValue, type SharedValue } from "react-native-reanimated";
import type { TSideFlight } from "../interface";

const useSideFlight = (progress: SharedValue<number>): TSideFlight => {
  const flight = useDerivedValue<number>(() =>
    smoothstep(PLAYER_CONTENT_FLIGHT_START, PLAYER_CONTENT_FLIGHT_LAND, clamp01(progress.get())),
  );
  const arrival = useDerivedValue<number>(() =>
    smoothstep(PLAYER_CONTENT_FLIGHT_LAND, PLAYER_CONTENT_FLIGHT_HANDOFF, clamp01(progress.get())),
  );
  const flightBlur = useDerivedValue<number>(
    () => PLAYER_CONTENT_FLIGHT_BLUR * Math.sin(Math.PI * flight.get()),
  );
  const flightTint = useDerivedValue<number>(() =>
    smoothstep(
      PLAYER_CONTENT_FLIGHT_TINT[0],
      PLAYER_CONTENT_FLIGHT_TINT[1],
      clamp01(progress.get()),
    ),
  );

  return { flight, arrival, flightBlur, flightTint };
};

export { useSideFlight };
