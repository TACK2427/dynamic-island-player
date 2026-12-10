import type { TWaveformBand } from "../interface";

// these are jus random waveforms.
const WAVEFORM_BANDS: TWaveformBand[] = [
  {
    base: 0.26,
    swing: 0.18,
    rate: 0.37,
    phase: 0.0,
    kick: 0.68,
    snare: 0.04,
    hat: 0.0,
  },
  {
    base: 0.3,
    swing: 0.24,
    rate: 0.53,
    phase: 1.7,
    kick: 0.42,
    snare: 0.14,
    hat: 0.0,
  },
  {
    base: 0.34,
    swing: 0.3,
    rate: 0.71,
    phase: 3.1,
    kick: 0.1,
    snare: 0.3,
    hat: 0.06,
  },
  {
    base: 0.26,
    swing: 0.28,
    rate: 0.89,
    phase: 4.6,
    kick: 0.04,
    snare: 0.52,
    hat: 0.12,
  },
  {
    base: 0.16,
    swing: 0.2,
    rate: 1.13,
    phase: 2.3,
    kick: 0.0,
    snare: 0.3,
    hat: 0.34,
  },
  {
    base: 0.1,
    swing: 0.16,
    rate: 1.31,
    phase: 5.2,
    kick: 0.0,
    snare: 0.18,
    hat: 0.4,
  },
];

const WAVEFORM_BAR_WIDTH: number = 2.67;
const WAVEFORM_BAR_GAP: number = 2;
const WAVEFORM_DEFAULT_HEIGHT: number = 18;
const WAVEFORM_MAX_HEIGHT_RATIO: number = 0.9;
const WAVEFORM_WIDTH_EXPANSION: number = 0.145;

const WAVEFORM_BEAT_S: number = 60 / 112;
const WAVEFORM_KICK_DECAY_S: number = 0.13;
const WAVEFORM_SNARE_DECAY_S = 0.1;
const WAVEFORM_HAT_DECAY_S = 0.05;
const WAVEFORM_SECTION_S = 17;

const WAVEFORM_PLAY_OMEGA = 8.95 / 0.325;
const WAVEFORM_PLAY_DAMPING = 0.83;
const WAVEFORM_PAUSE_OMEGA = 8.95 / 0.6;
const WAVEFORM_PAUSE_DAMPING = 1;
const WAVEFORM_MAX_DT_S = 1 / 30;
const WAVEFORM_SUBSTEP_S = 1 / 120;
const WAVEFORM_SETTLE_EPSILON: number = 0.001;

export {
  WAVEFORM_BANDS,
  WAVEFORM_BAR_GAP,
  WAVEFORM_BAR_WIDTH,
  WAVEFORM_BEAT_S,
  WAVEFORM_DEFAULT_HEIGHT,
  WAVEFORM_HAT_DECAY_S,
  WAVEFORM_KICK_DECAY_S,
  WAVEFORM_MAX_DT_S,
  WAVEFORM_MAX_HEIGHT_RATIO,
  WAVEFORM_PAUSE_DAMPING,
  WAVEFORM_PAUSE_OMEGA,
  WAVEFORM_PLAY_DAMPING,
  WAVEFORM_PLAY_OMEGA,
  WAVEFORM_SECTION_S,
  WAVEFORM_SETTLE_EPSILON,
  WAVEFORM_SNARE_DECAY_S,
  WAVEFORM_SUBSTEP_S,
  WAVEFORM_WIDTH_EXPANSION,
};
