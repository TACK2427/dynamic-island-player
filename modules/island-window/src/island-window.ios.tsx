import { requireNativeView } from "expo";
import type { ComponentType, FC } from "react";
import {
  ISLAND_WINDOW_MODULE_NAME,
  ISLAND_WINDOW_VIEW_NAME,
} from "./constants/island-window.const";
import type { IIslandWindow } from "./interface";
import { registerComponent } from "./utils/register-component.util";

const NativeIslandWindow: ComponentType<IIslandWindow> =
  requireNativeView<IIslandWindow>(
    ISLAND_WINDOW_MODULE_NAME,
    ISLAND_WINDOW_VIEW_NAME,
  );

const IslandWindowBase: FC<IIslandWindow> = (
  props,
): React.JSX.Element & React.ReactNode => <NativeIslandWindow {...props} />;
const IslandWindow = registerComponent("IslandWindow", IslandWindowBase);

export { IslandWindow };
