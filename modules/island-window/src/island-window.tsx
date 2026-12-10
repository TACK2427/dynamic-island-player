import type { FC } from "react";
import { View } from "react-native";
import type { IIslandWindow } from "./interface";
import { registerComponent } from "./utils/register-component.util";

const IslandWindowBase: FC<IIslandWindow> = ({
  style,
  children,
}): React.ReactNode & React.JSX.Element => (
  <View style={style} pointerEvents="box-none">
    {children}
  </View>
);

const IslandWindow = registerComponent("IslandWindow", IslandWindowBase);

export { IslandWindow };
