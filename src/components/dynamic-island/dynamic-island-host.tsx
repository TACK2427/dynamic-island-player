import { ISLAND_HOST_NAME } from "@/constants/island.const";
import { IslandWindow } from "@/modules/island-window";
import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { StyleSheet } from "react-native";
import { PortalHost } from "react-native-teleport";

const DynamicIslandHostBase: FC = () => (
  <IslandWindow style={StyleSheet.absoluteFill} statusBarHidden>
    <PortalHost name={ISLAND_HOST_NAME} style={StyleSheet.absoluteFill} />
  </IslandWindow>
);

const DynamicIslandHost = registerComponent("DynamicIslandHost", DynamicIslandHostBase);

export { DynamicIslandHost };
