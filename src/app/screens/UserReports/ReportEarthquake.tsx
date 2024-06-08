import { useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";

import axios from "axios";
import { Button } from "@rneui/base";
import { Input } from "@rneui/themed";
import { SafeAreaView } from "react-native-safe-area-context";

import { styles } from "../../common/styles/style";
import { showToastWithGravityAndOffset } from "../../common/utilities/functions";

export const ReportEarthquake = ({ navigation }: any) => {
  const [title, setTitle] = useState("");
  const [magnitude, setMagnitude] = useState("");
  const [place, setPlace] = useState("");
  const [date, setDate] = useState("");
  const [tsunami, setTsunami] = useState("");
  const [status, setStatus] = useState("");

  const postEarthquake = () => {
    axios
      .post(
        `https://example.mockapi.io/earthquake/myReportedEarthquakes`,
        {
          title,
          mag: magnitude as unknown as number,
          place,
          time: date,
          tsunami,
          status,
        }
      )
      .then(() => {
        navigation.navigate("MyReports");
      })
      .catch(() => {
        showToastWithGravityAndOffset({ mess: "Error posting data" });
      });
  };

  return (
    <SafeAreaView style={styles.insideContainer}>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 70,
          marginBottom: 30,
        }}
      >
        <TouchableOpacity onPress={() => navigation.navigate("MyReports")}>
          <Image
            source={require("../../assets/backButton.png")}
            style={{ width: 30, height: 30 }}
          />
        </TouchableOpacity>
        <View>
          <Text style={{ fontSize: 20, color: "#004BA8" }}>
            Report Earthquake
          </Text>
        </View>
      </View>
      <View>
        <Input placeholder="Title" value={title} onChangeText={setTitle} />
        <Input
          placeholder="Magnitude"
          keyboardType="number-pad"
          inputMode="numeric"
          value={magnitude}
          onChangeText={setMagnitude}
        />
        <Input placeholder="Place" value={place} onChangeText={setPlace} />
        <Input placeholder="Date" value={date} onChangeText={setDate} />
        <Input
          placeholder="Tsunami"
          value={tsunami}
          onChangeText={setTsunami}
        />
        <Input placeholder="Status" value={status} onChangeText={setStatus} />
        <Button onPress={() => postEarthquake()}>
          <Text>Submit</Text>
        </Button>
      </View>
    </SafeAreaView>
  );
};
