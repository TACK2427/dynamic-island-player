import type { FC } from "react";
import React from "react";
import type { IAirPlayButton } from "./interface";
import { NativeAirPlayButton } from "./native-module";
import { processTint } from "./utils/process-tint.util";
import { registerComponent } from "./utils/register-component.util";

const AirPlayButtonBase: FC<IAirPlayButton> = ({
  tintColor,
  activeTintColor,
  ...rest
}): (React.ReactNode & React.JSX.Element) | null => {
  if (!NativeAirPlayButton) return null;
  return (
    <NativeAirPlayButton
      {...rest}
      tintColor={processTint(tintColor)}
      activeTintColor={processTint(activeTintColor)}
    />
  );
};

const AirPlayButton = registerComponent("AirPlayButton", AirPlayButtonBase);

export { AirPlayButton };
