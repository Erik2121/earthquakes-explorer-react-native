import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../styles/style";
import { clearStorage } from "../../common/storage/localDataStorage";
import { Button } from "@rneui/base";
import NavBar from "../common/NavBar";

export const Settings = ({ navigation }: any) => {
  const clearLocalData = () => {
    clearStorage();
  };
  return (
    <SafeAreaView style={styles.insideContainer}>
      <Text style={{ fontSize: 20, color: "#004BA8", textAlign: "center" }}>
        Settings
      </Text>
      <View
        style={{
          width: "100%",
          height: "91%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Button onPress={clearLocalData}>
          <Text style={{ color: "white" }}>Clear local data</Text>
        </Button>
      </View>
      <NavBar navigation={navigation} />
    </SafeAreaView>
  );
};
