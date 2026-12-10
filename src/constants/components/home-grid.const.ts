import type { SFSymbol } from "expo-symbols";

const HOME_GRID_ICONS: readonly SFSymbol[] = [
  "play.rectangle.fill",
  "camera.macro",
  "mappin",
  "message.fill",
  "quote.closing",
  "leaf.fill",
  "moon.fill",
  "sparkle",
  "photo.fill",
  "music.note",
  "calendar",
  "gearshape.fill",
];
const HOME_GRID_ICON_TINT: string = "rgba(255,255,255,0.92)";
const HOME_GRID_HINT: string = "Tap the island";
const HOME_GRID_TOP_OFFSET: number = 24;

export { HOME_GRID_HINT, HOME_GRID_ICON_TINT, HOME_GRID_ICONS, HOME_GRID_TOP_OFFSET };
