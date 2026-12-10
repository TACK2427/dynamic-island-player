# dynamic-island-player

An experimental Dynamic Island music player.

---

https://github.com/user-attachments/assets/580395e7-0a89-44ac-a6a6-0c77be8a50d5


## ⚙️ Installation

```bash
git clone https://github.com/rit3zh/dynamic-island-player
cd dynamic-island-player
bun install
bunx expo run:ios
```

The app uses local native modules ([`modules/`](modules)), so it needs a development build and won't run in Expo Go. It is iOS only and looks best on a device with a Dynamic Island. On other platforms the native views fall back to plain React Native views.

---

## 🚀 Usage

Put `DynamicIslandHost` once in the root layout, then give `DynamicIsland` a player from `usePlayer`:

```tsx
import { DynamicIsland } from "@/components/dynamic-island";
import { PLAYLIST_TRACKS } from "@/constants/playlist.const";
import { usePlayer } from "@/hooks/use-player";

export default function Screen() {
  const player = usePlayer(PLAYLIST_TRACKS);

  return <DynamicIsland player={player} />;
}
```

```tsx
<GestureHandlerRootView style={StyleSheet.absoluteFill}>
  <SafeAreaProvider>
    <PortalProvider>
      <Stack screenOptions={{ headerShown: false }} />
      <DynamicIslandHost />
    </PortalProvider>
  </SafeAreaProvider>
</GestureHandlerRootView>
```

Tap the compact island to open the panel. Tap the panel or drag it down to turn it into the full player, and swipe up to put it back in the island.

`usePlayer` returns:

| Field         | Type                        |
| ------------- | --------------------------- |
| `track`       | `TTrack`                    |
| `upNext`      | `TTrack`                    |
| `isPlaying`   | `boolean`                   |
| `elapsed`     | `number`                    |
| `togglePlay`  | `() => void`                |
| `skipBack`    | `() => void`                |
| `skipForward` | `() => void`                |
| `seek`        | `(seconds: number) => void` |

---

## 🧩 Customizing

| What                                  | Where                                                                                                                          |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Tracks (title, artwork, video)        | [`src/data/apple-playlist.json`](src/data/apple-playlist.json)                                                                 |
| Island sizes and panel layout         | [`src/constants/island.const.ts`](src/constants/island.const.ts)                                                               |
| Springs, blur and swipe to dismiss    | [`src/constants/components/dynamic-island.const.ts`](src/constants/components/dynamic-island.const.ts)                         |
| Full player layout and hero artwork   | [`src/constants/player.const.ts`](src/constants/player.const.ts)                                                               |
| Backdrop blur, saturation and reveal  | [`src/constants/components/player-backdrop.const.ts`](src/constants/components/player-backdrop.const.ts)                       |
| Seek bar, volume bar and waveform     | [`src/constants/components`](src/constants/components)                                                                         |
| Colours                               | [`src/constants/palette.const.ts`](src/constants/palette.const.ts)                                                             |
| Shaders                               | [`modules/artwork-backdrop/ios/Shaders`](modules/artwork-backdrop/ios/Shaders)                                                 |

The native modules:

| Module                                                 | What it does                                                         |
| ------------------------------------------------------ | -------------------------------------------------------------------- |
| [`artwork-backdrop`](modules/artwork-backdrop)         | Metal backdrop for artwork and video, and pulls a palette from it    |
| [`island-window`](modules/island-window)               | Overlay window so the island sits above everything                   |
| [`media-controls`](modules/media-controls)             | AirPlay button, system volume, animated glyphs and numeric text      |
| [`fade-mask`](modules/fade-mask)                       | Gradient fade mask                                                   |
| [`screen-corners`](modules/screen-corners)             | Reads the display corner radius so the player matches the screen     |

---

## 🧱 Stack

[Expo SDK 58](https://expo.dev/changelog) · [React Native 0.88](https://reactnative.dev/) · [Expo Router](https://docs.expo.dev/router/introduction/) · [Expo Modules](https://docs.expo.dev/modules/overview/) · [Metal](https://developer.apple.com/metal/) · [Reanimated](https://docs.swmansion.com/react-native-reanimated/) · [Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/)
