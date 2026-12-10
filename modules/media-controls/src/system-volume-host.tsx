import type { FC } from "react";
import type { ISystemVolumeHost } from "./interface";
import { NativeSystemVolume } from "./native-module";
import { registerComponent } from "./utils/register-component.util";

const SystemVolumeHostBase: FC<ISystemVolumeHost> = (
  props: ISystemVolumeHost,
): React.ReactNode => {
  if (!NativeSystemVolume) return null;
  return <NativeSystemVolume pointerEvents="none" {...props} />;
};

const SystemVolumeHost = registerComponent(
  "SystemVolumeHost",
  SystemVolumeHostBase,
);

export { SystemVolumeHost };
