import { View, Text, Button } from "react-native";
import { FIREBASE_AUTH } from "../../Firebase";

export const Home = () => {
  return (
    <View>
      <Text>Home</Text>
      <Button title="Logout" onPress={() => FIREBASE_AUTH.signOut()} />
    </View>
  );
};
