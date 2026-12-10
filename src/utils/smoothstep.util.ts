const smoothstep = (from: number, to: number, t: number): number => {
  "worklet";
  const x: number = Math.min(1, Math.max(0, (t - from) / (to - from)));
  return x * x * (3 - 2 * x);
};

export { smoothstep };
