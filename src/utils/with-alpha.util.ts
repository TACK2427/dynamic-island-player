const withAlpha = (hex: string, alpha: number): string => {
  const full: string =
    hex.length === 4
      ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`
      : hex.slice(0, 7);
  const channel: number = Math.round(Math.min(1, Math.max(0, alpha)) * 255);
  return `${full}${channel.toString(16).padStart(2, "0")}`;
};

export { withAlpha };
