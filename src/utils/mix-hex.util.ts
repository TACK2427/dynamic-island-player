const channel = (hex: string, offset: number): number =>
  parseInt(hex.slice(offset, offset + 2), 16);

/** Linear blend of two #rrggbb colours: t = 0 gives `from`, t = 1 gives `to`. */
const mixHex = (from: string, to: string, t: number): string =>
  `#${[1, 3, 5]
    .map((offset) =>
      Math.round(
        channel(from, offset) +
          (channel(to, offset) - channel(from, offset)) * t,
      )
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;

export { mixHex };
