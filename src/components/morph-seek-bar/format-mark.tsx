import {
  MORPH_SEEK_BAR_DOLBY_GLYPH,
  MORPH_SEEK_BAR_DOLBY_LOGO,
  MORPH_SEEK_BAR_DOLBY_PREFIX,
  MORPH_SEEK_BAR_LOSSLESS_GLYPH,
  MORPH_SEEK_BAR_LOSSLESS_LOGO,
} from "@/constants/components/morph-seek-bar.const";
import { isVectorGlyphSupported, VectorGlyph } from "@/modules/media-controls";
import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import type { IFormatMark } from "./interface";

const FormatMarkBase: FC<IFormatMark> = ({ format, color }) => {
  if (!isVectorGlyphSupported) return null;

  const isDolby = format.startsWith(MORPH_SEEK_BAR_DOLBY_PREFIX);
  return (
    <VectorGlyph
      name={isDolby ? MORPH_SEEK_BAR_DOLBY_GLYPH : MORPH_SEEK_BAR_LOSSLESS_GLYPH}
      tintColor={color}
      style={isDolby ? MORPH_SEEK_BAR_DOLBY_LOGO : MORPH_SEEK_BAR_LOSSLESS_LOGO}
    />
  );
};

const FormatMark = registerComponent("FormatMark", FormatMarkBase);

export { FormatMark };
