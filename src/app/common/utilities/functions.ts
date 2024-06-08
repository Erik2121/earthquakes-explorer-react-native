import { ToastAndroid } from "react-native";

export const showToastWithGravityAndOffset = ({ mess }: { mess: string }) => {
  ToastAndroid.showWithGravityAndOffset(
    mess,
    ToastAndroid.SHORT,
    ToastAndroid.TOP,
    45,
    50
  );
};

export const getColorBasedOnMagnitude = (magnitude: number) => {
  if (magnitude < 2) {
    return "green";
  } else if (magnitude >= 2 && magnitude < 4) {
    return "orange";
  } else {
    return "red";
  }
};
