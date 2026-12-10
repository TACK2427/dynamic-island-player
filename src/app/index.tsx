import type { FC } from "react";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { DynamicIsland } from "@/components/dynamic-island";
import { HomeSkeleton } from "@/components/home-skeleton";
import { HOME_SKELETON_TOP_OFFSET } from "@/constants/components/home-skeleton.const";
import { PALETTE_HOME_BACKGROUND } from "@/constants/palette.const";
import { PLAYLIST_TRACKS } from "@/constants/playlist.const";
import { usePlayer } from "@/hooks/use-player";
import { useWarmPlaylist } from "@/hooks/use-warm-playlist";

const Index: FC = () => {
  const insets = useSafeAreaInsets();
  const player = usePlayer(PLAYLIST_TRACKS);
  useWarmPlaylist(PLAYLIST_TRACKS, player.track);

  return (
    <View style={styles.screen}>
      <HomeSkeleton top={insets.top + HOME_SKELETON_TOP_OFFSET} />
      <DynamicIsland player={player} />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: PALETTE_HOME_BACKGROUND,
  },
});

export default Index;
