import type { TIslandColors, TTrackColors } from "./interface";

const PALETTE_ISLAND: TIslandColors = {
  island: "#000000",
  accent: "#A4C930",
  primaryText: "#FFFFFF",
  secondaryText: "#8D8C93",
  timeText: "#8D8D92",
  progressFill: "#9B9BA2",
  progressTrack: "#252526",
  progressFillActive: "#FFFFFF",
  progressTrackActive: "#29292B",
  timeTextActive: "#FFFFFF",
  pressHighlight: "rgba(255,255,255,0.075)",
  muted: "rgba(255,255,255,0.5)",
};

const PALETTE_NEUTRAL_TRACK: TTrackColors = {
  background: "#1C1C1E",
  primaryText: "#FFFFFF",
  secondaryText: "#AEAEB2",
  tertiaryText: "#8E8E93",
  isDark: true,
};

const PALETTE_HOME_BACKGROUND: string = "#F7F7F5";

export { PALETTE_HOME_BACKGROUND, PALETTE_ISLAND, PALETTE_NEUTRAL_TRACK };
