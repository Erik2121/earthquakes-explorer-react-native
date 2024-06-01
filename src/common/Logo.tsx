import { Image } from "react-native";
export const Logo = () => {
  return (
    <Image
      source={require("../../assets/icon.png")}
      style={{ width: 128, height: 128, marginBottom: 20 }}
    />
  );
};
