const clamp01 = (value: number): number => {
  "worklet";
  return Math.min(1, Math.max(0, value));
};

export { clamp01 };
