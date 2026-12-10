import { VOLUME_BAR_FOLLOW_MS } from "@/constants/components/volume-bar.const";
import { SLIDER_GRAB_SPRING, SLIDER_RELEASE_SPRING } from "@/constants/slider.const";
import { setSystemVolume, useSystemVolume } from "@/modules/media-controls";
import { clamp01 } from "@/utils/clamp01.util";
import { useEffect, useRef } from "react";
import type { GestureResponderEvent, LayoutChangeEvent } from "react-native";
import { useSharedValue, withSpring, withTiming } from "react-native-reanimated";
import type { TVolumeDrag, TVolumeGrab } from "../interface";

const useVolumeDrag = (): TVolumeDrag => {
  const volume: number = useSystemVolume();
  const value = useSharedValue<number>(volume);
  const active = useSharedValue<number>(0);
  const width = useRef<number>(0);
  const grab = useRef<TVolumeGrab | null>(null);

  useEffect(() => {
    if (grab.current) return;
    value.set(withTiming(volume, { duration: VOLUME_BAR_FOLLOW_MS }));
  }, [volume, value]);

  const onLayout = (event: LayoutChangeEvent) => {
    width.current = event.nativeEvent.layout.width;
  };

  const onGrant = (event: GestureResponderEvent) => {
    grab.current = { x: event.nativeEvent.pageX, value: value.get() };
    active.set(withSpring(1, SLIDER_GRAB_SPRING));
  };

  const onMove = (event: GestureResponderEvent) => {
    const start: TVolumeGrab | null = grab.current;
    if (!start || width.current === 0) return;
    const next: number = clamp01(start.value + (event.nativeEvent.pageX - start.x) / width.current);
    value.set(next);
    setSystemVolume(next);
  };

  const onRelease = () => {
    grab.current = null;
    active.set(withSpring(0, SLIDER_RELEASE_SPRING));
  };

  return { volume, value, active, onLayout, onGrant, onMove, onRelease };
};

export { useVolumeDrag };
