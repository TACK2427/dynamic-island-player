import {
  WAVEFORM_BEAT_S,
  WAVEFORM_HAT_DECAY_S,
  WAVEFORM_KICK_DECAY_S,
  WAVEFORM_SECTION_S,
  WAVEFORM_SNARE_DECAY_S,
} from "@/constants/components/waveform.const";
import type { TWaveformBand } from "@/constants/interface";

const TAU: number = Math.PI * 2;

const hash = (n: number): number => {
  "worklet";
  const x: number = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

const hit = (since: number, decay: number, amount: number): number => {
  "worklet";
  return amount * Math.exp(-since / decay);
};

const waveformEnergy = (t: number, band: TWaveformBand): number => {
  "worklet";
  const beats: number = t / WAVEFORM_BEAT_S;
  const beatIndex: number = Math.floor(beats);
  const sinceBeat: number = (beats - beatIndex) * WAVEFORM_BEAT_S;

  const eighths: number = beats * 2;
  const eighthIndex: number = Math.floor(eighths);
  const sinceEighth: number = (eighths - eighthIndex) * (WAVEFORM_BEAT_S / 2);

  const section: number = 0.78 + 0.22 * Math.sin((TAU * t) / WAVEFORM_SECTION_S);

  const kickOnBeat: number = hit(sinceBeat, WAVEFORM_KICK_DECAY_S, 0.75 + 0.25 * hash(beatIndex));
  const ghostKick: number =
    eighthIndex % 2 === 1 && hash(eighthIndex * 3.1) > 0.72
      ? hit(sinceEighth, WAVEFORM_KICK_DECAY_S, 0.6)
      : 0;
  const kick: number = Math.max(kickOnBeat, ghostKick);

  const snare: number =
    beatIndex % 2 === 1
      ? hit(sinceBeat, WAVEFORM_SNARE_DECAY_S, 0.8 + 0.2 * hash(beatIndex * 7.7))
      : 0;

  const hat: number = hit(sinceEighth, WAVEFORM_HAT_DECAY_S, 0.45 + 0.55 * hash(eighthIndex * 5.3));

  const phase: number = TAU * band.rate * t + band.phase;
  const wander: number = 0.5 + 0.3 * Math.sin(phase) + 0.2 * Math.sin(phase * 2.37 + 1.3);

  const value: number =
    band.base +
    band.swing * wander +
    band.kick * kick +
    band.snare * snare +
    band.hat * hat;

  return Math.min(1, Math.max(0, value * section));
};

export { waveformEnergy };
