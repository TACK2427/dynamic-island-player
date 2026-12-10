type TArtworkColors = {
  background: string;
  primaryText: string;
  secondaryText: string;
  tertiaryText: string;
  quaternaryText: string;
  isDark: boolean;
};

type TAppleArtwork = {
  template: string;
  width: number;
  height: number;
  colors: TArtworkColors;
};

export { type TAppleArtwork, type TArtworkColors };
