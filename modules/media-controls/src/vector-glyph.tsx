import type { FC } from "react";
import React from "react";
import type { IVectorGlyph } from "./interface";
import { NativeVectorGlyph } from "./native-module";
import { processTint } from "./utils/process-tint.util";
import { registerComponent } from "./utils/register-component.util";

const VectorGlyphBase: FC<IVectorGlyph> = ({
  tintColor,
  ...rest
}): React.JSX.Element | React.ReactNode | null => {
  if (!NativeVectorGlyph) return null;
  return (
    <NativeVectorGlyph
      pointerEvents="none"
      {...rest}
      tintColor={processTint(tintColor)}
    />
  );
};

const VectorGlyph = registerComponent("VectorGlyph", VectorGlyphBase);

export { VectorGlyph };
