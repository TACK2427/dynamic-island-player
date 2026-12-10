import type { TMorphLayout } from "@/constants/interface";
import {
  ISLAND_EXPANDED_SIDE_MARGIN,
  ISLAND_GRABBER_BOTTOM_INSET,
  ISLAND_PANEL_ART_INSET,
  ISLAND_PANEL_ART_RADIUS,
  ISLAND_PANEL_ART_SIZE,
  ISLAND_PANEL_ART_TOP,
  ISLAND_PANEL_CONTROLS_CENTER_Y,
  ISLAND_PANEL_PHONES_RIGHT,
  ISLAND_PANEL_PROGRESS_CENTER_Y,
  ISLAND_PANEL_PROGRESS_INSET,
  ISLAND_PANEL_STAR_LEFT,
  ISLAND_PANEL_TEXT_HEIGHT,
  ISLAND_PANEL_TEXT_LEFT,
  ISLAND_PANEL_TEXT_RIGHT,
  ISLAND_PANEL_TEXT_TOP,
  ISLAND_PANEL_TIME_GAP,
  ISLAND_PANEL_TIME_LEFT_WIDTH,
  ISLAND_PANEL_TIME_RIGHT_WIDTH,
  ISLAND_PANEL_TIME_SIZE,
  ISLAND_PANEL_WAVE_CENTER_Y,
  ISLAND_PANEL_WAVE_HEIGHT,
  ISLAND_PANEL_WAVE_RIGHT,
  ISLAND_PANEL_WAVE_WIDTH,
} from "@/constants/island.const";
import {
  PLAYER_ACTION_GAP,
  PLAYER_ACTION_SIZE,
  PLAYER_BOTTOM_ROW,
  PLAYER_BOTTOM_ROW_INSET,
  PLAYER_CONTROLS_ABOVE_VOLUME,
  PLAYER_CONTROLS_SCALE,
  PLAYER_DOCK_CONTROLS_HEIGHT,
  PLAYER_GRABBER_TOP,
  PLAYER_HERO_FADE_START,
  PLAYER_HERO_SHARE,
  PLAYER_PADDING,
  PLAYER_SEEK_ABOVE_CONTROLS,
  PLAYER_TEXT_SCALE,
  PLAYER_TIME_SIZE,
  PLAYER_TIMES_BELOW_SEEK,
  PLAYER_TITLE_ABOVE_SEEK,
  PLAYER_VOLUME_ABOVE_BOTTOM_ROW,
} from "@/constants/player.const";
import { SLIDER_ROW_HEIGHT } from "@/constants/slider.const";
import type { TMorphLayoutInput } from "../interface";

const computeMorphLayout = ({
  screen,
  insets,
  top,
  fullRadius,
  expanded,
}: TMorphLayoutInput): TMorphLayout => {
  const { width, height } = screen;
  const margin: number = ISLAND_EXPANDED_SIDE_MARGIN;

  const bottomRowY: number = height - Math.max(insets.bottom, 12) - PLAYER_BOTTOM_ROW;
  const volumeY: number = bottomRowY - PLAYER_VOLUME_ABOVE_BOTTOM_ROW;
  const controlsY: number = volumeY - PLAYER_CONTROLS_ABOVE_VOLUME;
  const seekY: number = controlsY - PLAYER_SEEK_ABOVE_CONTROLS;
  const textHeight: number = ISLAND_PANEL_TEXT_HEIGHT / PLAYER_TEXT_SCALE;
  const titleTop: number = seekY - SLIDER_ROW_HEIGHT / 2 - PLAYER_TITLE_ABOVE_SEEK - textHeight;
  const heroHeight: number = Math.round(height * PLAYER_HERO_SHARE);
  const islandTextWidth: number = expanded.width - ISLAND_PANEL_TEXT_LEFT - ISLAND_PANEL_TEXT_RIGHT;

  const rowLeft: number = margin + ISLAND_PANEL_PROGRESS_INSET;
  const rowRight: number = width - margin - ISLAND_PANEL_PROGRESS_INSET;
  const trackLeft: number = rowLeft + ISLAND_PANEL_TIME_LEFT_WIDTH + ISLAND_PANEL_TIME_GAP;
  const trackRight: number = rowRight - ISLAND_PANEL_TIME_RIGHT_WIDTH - ISLAND_PANEL_TIME_GAP;

  const dockControls: number = PLAYER_DOCK_CONTROLS_HEIGHT / 2;
  const dockVolumeY: number = dockControls + (volumeY - controlsY);
  const dockBottomRowY: number = dockControls + (bottomRowY - controlsY);

  const actionsY: number = titleTop + textHeight / 2;
  const actionRight: number = width - PLAYER_PADDING - PLAYER_ACTION_SIZE / 2;

  return {
    screenWidth: width,
    screenHeight: height,
    frameHeight: { island: expanded.height, full: height },
    travel: Math.max(1, height - (top + expanded.height)),
    heroHeight,
    cover: {
      x: margin + ISLAND_PANEL_ART_INSET,
      y: ISLAND_PANEL_ART_TOP,
      size: ISLAND_PANEL_ART_SIZE,
      radius: { island: ISLAND_PANEL_ART_RADIUS, full: fullRadius },
      fadeStart: {
        island: Math.min(0.95, width / heroHeight + 0.03),
        full: PLAYER_HERO_FADE_START,
      },
    },
    text: {
      width: islandTextWidth / PLAYER_TEXT_SCALE,
      height: textHeight,
      x: { island: margin + ISLAND_PANEL_TEXT_LEFT, full: PLAYER_PADDING },
      y: { island: ISLAND_PANEL_TEXT_TOP, full: titleTop },
      scale: { island: PLAYER_TEXT_SCALE, full: 1 },
    },
    wave: {
      width: ISLAND_PANEL_WAVE_WIDTH,
      height: ISLAND_PANEL_WAVE_HEIGHT,
      right: {
        island: width - margin - ISLAND_PANEL_WAVE_RIGHT,
        full: actionRight - PLAYER_ACTION_SIZE / 2,
      },
      centerY: { island: ISLAND_PANEL_WAVE_CENTER_Y, full: actionsY },
    },
    actions: {
      size: PLAYER_ACTION_SIZE,
      x: [actionRight - PLAYER_ACTION_SIZE - PLAYER_ACTION_GAP, actionRight],
      y: actionsY,
    },
    seek: {
      bottom: { island: expanded.height - ISLAND_PANEL_PROGRESS_CENTER_Y, full: height - seekY },
      trackX: { island: trackLeft, full: PLAYER_PADDING },
      trackWidth: { island: trackRight - trackLeft, full: width - PLAYER_PADDING * 2 },
      leftX: { island: rowLeft, full: PLAYER_PADDING },
      rightX: { island: rowRight, full: width - PLAYER_PADDING },
      timesDy: { island: 0, full: PLAYER_TIMES_BELOW_SEEK },
      timeScale: { island: ISLAND_PANEL_TIME_SIZE / PLAYER_TIME_SIZE, full: 1 },
    },
    dock: {
      width,
      height: dockBottomRowY + 22,
      bottom: { island: expanded.height - ISLAND_PANEL_CONTROLS_CENTER_Y, full: height - controlsY },
      scale: { island: 1 / PLAYER_CONTROLS_SCALE, full: 1 },
      volumeY: dockVolumeY,
      bottomRowY: dockBottomRowY,
      sideX: [
        PLAYER_PADDING + PLAYER_BOTTOM_ROW_INSET,
        width - PLAYER_PADDING - PLAYER_BOTTOM_ROW_INSET,
      ],
    },
    route: { x: margin + expanded.width - ISLAND_PANEL_PHONES_RIGHT },
    star: { x: margin + ISLAND_PANEL_STAR_LEFT },
    grabberBottom: ISLAND_GRABBER_BOTTOM_INSET,
    topGrabberY: insets.top + PLAYER_GRABBER_TOP,
  };
};

export { computeMorphLayout };
