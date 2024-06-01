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
