import { isGlassEffectAPIAvailable, isLiquidGlassAvailable } from "expo-glass-effect";

const GLASS_SUPPORTED: boolean = isLiquidGlassAvailable() && isGlassEffectAPIAvailable();
const GLASS_MIN_VISIBILITY: number = 0.02;
const GLASS_TINT_COLOR: string = "#FFFFFF";
const GLASS_TINT_ALPHA_LIGHT: number = 0.04;
const GLASS_TINT_ALPHA_DARK: number = 0.06;

export {
  GLASS_MIN_VISIBILITY,
  GLASS_SUPPORTED,
  GLASS_TINT_ALPHA_DARK,
  GLASS_TINT_ALPHA_LIGHT,
  GLASS_TINT_COLOR,
};
