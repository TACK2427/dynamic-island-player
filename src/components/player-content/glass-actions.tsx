import {
  PLAYER_CONTENT_GLASS_SPACING,
  PLAYER_CONTENT_LABEL_FAVORITE,
  PLAYER_CONTENT_LABEL_MORE,
  PLAYER_CONTENT_LABEL_UNFAVORITE,
} from "@/constants/components/player-content.const";
import { GLASS_SUPPORTED } from "@/constants/glass.const";
import { registerComponent } from "@/utils/register-component.util";
import { GlassContainer } from "expo-glass-effect";
import type { FC } from "react";
import { StyleSheet, View } from "react-native";
import { GlassDisc } from "../ui/glass-disc";
import type { IGlassActions } from "./interface";

const GlassActionsBase: FC<IGlassActions> = ({
  size,
  gap,
  colors,
  visibility,
  favorite,
  onFavorite,
  starArrival,
}) => {
  const discs = (
    <>
      <GlassDisc
        icon={favorite ? "star.fill" : "star"}
        label={favorite ? PLAYER_CONTENT_LABEL_UNFAVORITE : PLAYER_CONTENT_LABEL_FAVORITE}
        size={size}
        colors={colors}
        visibility={visibility}
        glyphOpacity={starArrival}
        onPress={onFavorite}
      />
      <GlassDisc
        icon="ellipsis"
        label={PLAYER_CONTENT_LABEL_MORE}
        size={size}
        colors={colors}
        visibility={visibility}
      />
    </>
  );

  if (!GLASS_SUPPORTED) return <View style={[styles.row, { gap }]}>{discs}</View>;

  return (
    <GlassContainer spacing={gap * PLAYER_CONTENT_GLASS_SPACING} style={[styles.row, { gap }]}>
      {discs}
    </GlassContainer>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
});

const GlassActions = registerComponent("GlassActions", GlassActionsBase);

export { GlassActions };
