import {
  HOME_GRID_HINT,
  HOME_GRID_ICON_TINT,
  HOME_GRID_ICONS,
} from "@/constants/components/home-grid.const";
import { registerComponent } from "@/utils/register-component.util";
import { SymbolView } from "expo-symbols";
import type { FC } from "react";
import { StyleSheet, Text, View } from "react-native";
import type { IHomeGrid } from "./interface";

const HomeGridBase: FC<IHomeGrid> = ({ top }) => (
  <View style={[styles.grid, { paddingTop: top }]}>
    {HOME_GRID_ICONS.map((name) => (
      <View key={name} style={styles.icon}>
        <SymbolView name={name} size={30} tintColor={HOME_GRID_ICON_TINT} />
      </View>
    ))}
    <Text style={styles.hint}>{HOME_GRID_HINT}</Text>
  </View>
);

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 28,
    paddingHorizontal: 30,
  },
  icon: {
    width: 64,
    height: 64,
    borderRadius: 16,
    borderCurve: "continuous",
    backgroundColor: "rgba(255,255,255,0.28)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "rgba(255,255,255,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  hint: {
    width: "100%",
    marginTop: 24,
    textAlign: "center",
    color: "rgba(60,58,55,0.6)",
    fontSize: 15,
    fontWeight: "500",
  },
});

const HomeGrid = registerComponent("HomeGrid", HomeGridBase);

export { HomeGrid };
