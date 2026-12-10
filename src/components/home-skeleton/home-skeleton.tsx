import { SkeletonBlock } from "@/components/ui/skeleton-block";
import {
  HOME_SKELETON_ALBUM_RADIUS,
  HOME_SKELETON_FADE_GRADIENT,
  HOME_SKELETON_FADE_HEIGHT,
  HOME_SKELETON_PULSE_MS,
  HOME_SKELETON_ROW_COUNT,
  HOME_SKELETON_ROW_GAP,
  HOME_SKELETON_SECTION_GAP,
  HOME_SKELETON_SHELF_COUNT,
  HOME_SKELETON_SHELF_GAP,
  HOME_SKELETON_SHELF_VISIBLE,
  HOME_SKELETON_SIDE_PADDING,
  HOME_SKELETON_TRACK_ART,
  HOME_SKELETON_TRACK_ART_RADIUS,
} from "@/constants/components/home-skeleton.const";
import { registerComponent } from "@/utils/register-component.util";
import { useEffect, type FC } from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import {
  Easing,
  cancelAnimation,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import type { IHomeSkeleton } from "./interface";

const SHELF: readonly number[] = Array.from(
  { length: HOME_SKELETON_SHELF_COUNT },
  (_, i) => i,
);
const ROWS: readonly number[] = Array.from(
  { length: HOME_SKELETON_ROW_COUNT },
  (_, i) => i,
);

const TITLE_WIDTHS: readonly `${number}%`[] = ["62%", "48%", "70%", "54%", "40%"];
const ARTIST_WIDTHS: readonly `${number}%`[] = ["36%", "44%", "30%", "40%", "34%"];

const SHELF_ORDER: number = 2;
const ROWS_ORDER: number = SHELF_ORDER + HOME_SKELETON_SHELF_COUNT + 1;

const HomeSkeletonBase: FC<IHomeSkeleton> = ({ top }) => {
  const { width: screenWidth } = useWindowDimensions();
  const clock = useSharedValue<number>(0);

  const albumSize: number =
    (screenWidth -
      HOME_SKELETON_SIDE_PADDING -
      HOME_SKELETON_SHELF_GAP * Math.floor(HOME_SKELETON_SHELF_VISIBLE)) /
    HOME_SKELETON_SHELF_VISIBLE;

  useEffect(() => {
    clock.set(
      withRepeat(
        withTiming(1, { duration: HOME_SKELETON_PULSE_MS, easing: Easing.linear }),
        -1,
      ),
    );
    return () => cancelAnimation(clock);
  }, [clock]);

  return (
    <View style={[styles.screen, { paddingTop: top }]} pointerEvents="none">
      <View style={styles.header}>
        <SkeletonBlock clock={clock} order={0} width={148} height={26} radius={8} />
        <SkeletonBlock clock={clock} order={0} width={34} height={34} radius={17} />
      </View>

      <View style={styles.section}>
        <SkeletonBlock clock={clock} order={1} width={104} height={13} radius={6.5} />
        <View style={styles.shelf}>
          {SHELF.map((i) => (
            <View key={i} style={[styles.album, { width: albumSize }]}>
              <SkeletonBlock
                clock={clock}
                order={SHELF_ORDER + i}
                width={albumSize}
                height={albumSize}
                radius={HOME_SKELETON_ALBUM_RADIUS}
              />
              <SkeletonBlock
                clock={clock}
                order={SHELF_ORDER + i}
                width={i % 2 === 0 ? "78%" : "64%"}
                height={10}
                radius={5}
              />
              <SkeletonBlock
                clock={clock}
                order={SHELF_ORDER + i}
                width={i % 2 === 0 ? "50%" : "58%"}
                height={8}
                radius={4}
              />
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <SkeletonBlock clock={clock} order={ROWS_ORDER - 1} width={88} height={13} radius={6.5} />
        <View style={styles.rows}>
          {ROWS.map((i) => (
            <View key={i} style={styles.row}>
              <SkeletonBlock
                clock={clock}
                order={ROWS_ORDER + i}
                width={HOME_SKELETON_TRACK_ART}
                height={HOME_SKELETON_TRACK_ART}
                radius={HOME_SKELETON_TRACK_ART_RADIUS}
              />
              <View style={styles.rowText}>
                <SkeletonBlock
                  clock={clock}
                  order={ROWS_ORDER + i}
                  width={TITLE_WIDTHS[i % TITLE_WIDTHS.length]}
                  height={11}
                  radius={5.5}
                />
                <SkeletonBlock
                  clock={clock}
                  order={ROWS_ORDER + i}
                  width={ARTIST_WIDTHS[i % ARTIST_WIDTHS.length]}
                  height={9}
                  radius={4.5}
                />
              </View>
              <SkeletonBlock
                clock={clock}
                order={ROWS_ORDER + i}
                width={26}
                height={8}
                radius={4}
              />
            </View>
          ))}
        </View>
      </View>

      <View style={styles.fade} />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: HOME_SKELETON_SIDE_PADDING,
    overflow: "hidden",
    gap: HOME_SKELETON_SECTION_GAP,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  section: {
    gap: 14,
  },
  shelf: {
    flexDirection: "row",
    gap: HOME_SKELETON_SHELF_GAP,
    marginRight: -HOME_SKELETON_SIDE_PADDING,
  },
  album: {
    gap: 8,
  },
  rows: {
    gap: HOME_SKELETON_ROW_GAP,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  rowText: {
    flex: 1,
    gap: 8,
  },
  fade: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: HOME_SKELETON_FADE_HEIGHT,
    backgroundImage: HOME_SKELETON_FADE_GRADIENT,
  },
});

const HomeSkeleton = registerComponent("HomeSkeleton", HomeSkeletonBase);

export { HomeSkeleton };
