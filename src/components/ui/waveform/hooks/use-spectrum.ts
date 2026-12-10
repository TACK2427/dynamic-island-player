import {
  WAVEFORM_BANDS,
  WAVEFORM_MAX_DT_S,
  WAVEFORM_PAUSE_DAMPING,
  WAVEFORM_PAUSE_OMEGA,
  WAVEFORM_PLAY_DAMPING,
  WAVEFORM_PLAY_OMEGA,
  WAVEFORM_SETTLE_EPSILON,
  WAVEFORM_SUBSTEP_S,
} from "@/constants/components/waveform.const";
import { springStep } from "@/utils/spring-step.util";
import { waveformEnergy } from "@/utils/waveform-energy.util";
import { useCallback, useEffect, useRef } from "react";
import {
  type SharedValue,
  useFrameCallback,
  useSharedValue,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

const BAND_COUNT: number = WAVEFORM_BANDS.length;

const useSpectrum = (playing: boolean): SharedValue<number[]> => {
  const levels = useSharedValue<number[]>(new Array(BAND_COUNT).fill(0));
  const velocities = useSharedValue<number[]>(new Array(BAND_COUNT).fill(0));
  const live = useSharedValue<boolean>(playing);
  const playingRef = useRef<boolean>(playing);
  const setActiveRef = useRef<(active: boolean) => void>(() => {});

  const stop = useCallback(() => {
    if (!playingRef.current) setActiveRef.current(false);
  }, []);

  const frame = useFrameCallback((info) => {
    "worklet";
    const dt: number = Math.min(
      (info.timeSincePreviousFrame ?? 0) / 1000,
      WAVEFORM_MAX_DT_S,
    );
    if (dt <= 0) return;

    const isPlaying: boolean = live.get();
    const omega: number = isPlaying
      ? WAVEFORM_PLAY_OMEGA
      : WAVEFORM_PAUSE_OMEGA;
    const zeta: number = isPlaying
      ? WAVEFORM_PLAY_DAMPING
      : WAVEFORM_PAUSE_DAMPING;
    const time: number = info.timestamp / 1000;

    const nextLevels: number[] = levels.get().slice();
    const nextVelocities: number[] = velocities.get().slice();
    let settled: boolean = !isPlaying;

    for (let i = 0; i < BAND_COUNT; i++) {
      const target: number = isPlaying
        ? waveformEnergy(time, WAVEFORM_BANDS[i])
        : 0;
      let position: number = nextLevels[i];
      let velocity: number = nextVelocities[i];
      let remaining: number = dt;
      while (remaining > 0) {
        const step: number = Math.min(remaining, WAVEFORM_SUBSTEP_S);
        const next = springStep(position, velocity, target, omega, zeta, step);
        position = next.position;
        velocity = next.velocity;
        remaining -= step;
      }
      nextLevels[i] = position;
      nextVelocities[i] = velocity;
      if (
        Math.abs(position - target) > WAVEFORM_SETTLE_EPSILON ||
        Math.abs(velocity) > WAVEFORM_SETTLE_EPSILON
      ) {
        settled = false;
      }
    }

    if (settled) {
      nextLevels.fill(0);
      nextVelocities.fill(0);
    }
    levels.set(nextLevels);
    velocities.set(nextVelocities);
    if (settled) scheduleOnRN(stop);
  }, playing);

  useEffect(() => {
    setActiveRef.current = frame.setActive;
    playingRef.current = playing;
    live.set(playing);
    frame.setActive(true);
  }, [playing, live, frame]);

  return levels;
};

export { useSpectrum };
