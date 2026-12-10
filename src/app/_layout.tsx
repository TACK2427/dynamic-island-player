import { Stack } from "expo-router";
import type { FC } from "react";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { PortalProvider } from "react-native-teleport";

import { DynamicIslandHost } from "@/components/dynamic-island";

const RootLayout: FC = () => (
  <GestureHandlerRootView style={StyleSheet.absoluteFill}>
    <SafeAreaProvider>
      <PortalProvider>
        <Stack screenOptions={{ headerShown: false }} />
        <DynamicIslandHost />
      </PortalProvider>
    </SafeAreaProvider>
  </GestureHandlerRootView>
);

export default RootLayout;
