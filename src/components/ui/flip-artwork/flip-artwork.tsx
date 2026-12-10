import { FLIP_ARTWORK_HALF_TURN } from "@/constants/components/flip-artwork.const";
import { registerComponent } from "@/utils/register-component.util";
import type { FC } from "react";
import { View } from "react-native";
import { FlipFace } from "./flip-face";
import { useFlip } from "./hooks/use-flip";
import type { IFlipArtwork } from "./interface";

const FlipArtworkBase: FC<IFlipArtwork> = ({
  id,
  color,
  source,
  size,
  radius,
  animatedRadius,
}) => {
  const { faces, angle, blur } = useFlip({ id, color, source }, size);

  return (
    <View style={{ width: size, height: size }}>
      {faces.map((art, index) => (
        <FlipFace
          key={index}
          art={art}
          offset={index * FLIP_ARTWORK_HALF_TURN}
          angle={angle}
          blur={blur}
          size={size}
          radius={radius}
          animatedRadius={animatedRadius}
        />
      ))}
    </View>
  );
};

const FlipArtwork = registerComponent("FlipArtwork", FlipArtworkBase);

export { FlipArtwork };
