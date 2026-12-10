import type { TAccent } from "@/constants/interface";
import {
  TRACK_ACCENT_DEPTH,
  TRACK_ACCENT_LIGHTNESS,
  TRACK_ACCENT_MIN_CHROMA,
  TRACK_ACCENT_MIN_SATURATION,
} from "@/constants/track.const";

type THsl = { h: number; s: number; l: number };

const toHsl = <T extends string>(hex: T): Required<THsl> => {
  const [r, g, b] = [1, 3, 5].map(
    (offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255,
  );
  const max: number = Math.max(r, g, b);
  const min: number = Math.min(r, g, b);
  const l: number = (max + min) / 2;
  const d: number = max - min;
  if (d === 0) return { h: 0, s: 0, l };
  const s: number = d / (1 - Math.abs(2 * l - 1));
  const h: number =
    max === r
      ? ((g - b) / d + 6) % 6
      : max === g
        ? (b - r) / d + 2
        : (r - g) / d + 4;
  return { h: h * 60, s, l };
};

const toHex = ({ h, s, l }: THsl): string => {
  const c: number = (1 - Math.abs(2 * l - 1)) * s;
  const x: number = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m: number = l - c / 2;
  const [r, g, b] =
    h < 60
      ? [c, x, 0]
      : h < 120
        ? [x, c, 0]
        : h < 180
          ? [0, c, x]
          : h < 240
            ? [0, x, c]
            : h < 300
              ? [x, 0, c]
              : [c, 0, x];
  return `#${[r, g, b]
    .map((v) =>
      Math.round((v + m) * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
};

const accentColors = (background: string, primaryText: string): TAccent => {
  const { h, s, l } = toHsl(background);
  const chroma: number = s * (1 - Math.abs(2 * l - 1));
  if (s < TRACK_ACCENT_MIN_SATURATION || chroma < TRACK_ACCENT_MIN_CHROMA)
    return { light: primaryText, deep: primaryText };
  const light: number = Math.max(l, TRACK_ACCENT_LIGHTNESS);
  return {
    light: toHex({ h, s, l: light }),
    deep: toHex({ h, s, l: light - TRACK_ACCENT_DEPTH }),
  };
};

export { accentColors };
