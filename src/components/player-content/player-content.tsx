import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { StyleSheet, View } from "react-native";
import { GestureDetector } from "react-native-gesture-handler";
import Animated from "react-native-reanimated";
import { MorphSeekBar } from "../morph-seek-bar";
import { CoverWindow } from "./cover-window";
import { useFavorite } from "./hooks/use-favorite";
import { usePlayerMorph } from "./hooks/use-player-morph";
import { useSideFlight } from "./hooks/use-side-flight";
import type { IPlayerContent } from "./interface";
import { IslandGrabber } from "./island-grabber";
import { PlayerActions } from "./player-actions";
import { PlayerDock } from "./player-dock";
import { PlayerTitle } from "./player-title";
import { PlayerWave } from "./player-wave";
import { RouteFlight } from "./route-flight";
import { StarFlight } from "./star-flight";
import { TopGrabber } from "./top-grabber";

const PlayerContentBase: FC<IPlayerContent> = ({
  width,
  height,
  player,
  layout,
  progress,
  stretch,
  gesture,
  colors,
  palette,
  playing,
  live,
  videoUrl,
  onPalette,
}) => {
  const { track, elapsed, isPlaying } = player;
  const centerX: number = width / 2;
  const { frame, extras, extrasStyle, pageStyle } = usePlayerMorph({
    layout,
    progress,
    stretch,
    palette,
  });
  const flight = useSideFlight(progress);
  const { favorite, toggleFavorite } = useFavorite(track.id);

  return (
    <View style={{ width, height }} pointerEvents="box-none">
      <GestureDetector gesture={gesture}>
        <View style={StyleSheet.absoluteFill} accessible={false} />
      </GestureDetector>

      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, pageStyle]}
      />

      <CoverWindow
        width={width}
        height={height}
        track={track}
        layout={layout}
        progress={progress}
        isPlaying={isPlaying}
        playing={playing}
        videoUrl={videoUrl}
        colors={colors}
        pageStyle={pageStyle}
        onPalette={onPalette}
      />

      <TopGrabber
        centerX={centerX}
        top={layout.topGrabberY}
        color={colors.sub}
        progress={progress}
      />

      <PlayerTitle
        title={track.title}
        artist={track.artist}
        layout={layout}
        progress={progress}
        palette={palette}
      />

      <PlayerWave
        layout={layout}
        progress={progress}
        playing={isPlaying}
        color={track.color}
        colorEnd={track.colorDeep}
      />

      <PlayerActions
        layout={layout}
        progress={progress}
        extras={extras}
        live={live}
        colors={colors}
        favorite={favorite}
        onFavorite={toggleFavorite}
        arrival={flight.arrival}
      />

      <MorphSeekBar
        elapsed={elapsed}
        duration={track.duration}
        onSeek={player.seek}
        layout={layout}
        progress={progress}
        frame={frame}
        palette={palette}
        colors={colors}
        format={track.format}
        formatColor={colors.faint}
        extrasStyle={extrasStyle}
      />

      <PlayerDock
        player={player}
        layout={layout}
        centerX={centerX}
        frame={frame}
        progress={progress}
        palette={palette}
        colors={colors}
        live={live}
        extras={extras}
        extrasStyle={extrasStyle}
        arrival={flight.arrival}
      />

      <RouteFlight
        layout={layout}
        centerX={centerX}
        frame={frame}
        progress={progress}
        flight={flight}
        colors={colors}
      />

      <StarFlight
        layout={layout}
        centerX={centerX}
        frame={frame}
        progress={progress}
        flight={flight}
        colors={colors}
        live={live}
        favorite={favorite}
        onFavorite={toggleFavorite}
      />

      <IslandGrabber
        centerX={centerX}
        bottom={layout.grabberBottom}
        frame={frame}
        progress={progress}
      />
    </View>
  );
};

const PlayerContent = registerComponent("PlayerContent", PlayerContentBase);

export { PlayerContent };
