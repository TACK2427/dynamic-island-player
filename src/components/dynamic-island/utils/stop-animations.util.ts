import { cancelAnimation, type SharedValue } from "react-native-reanimated";

const stopAnimations = (values: SharedValue<number>[]) => {
  for (const value of values) cancelAnimation(value);
};

export { stopAnimations };
