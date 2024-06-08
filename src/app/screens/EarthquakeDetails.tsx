import axios from "axios";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../styles/style";
import { TouchableOpacity, View, Text, Image } from "react-native";
import { getColorBasedOnMagnitude } from "./Home";

export const EarthquakeDetails = ({ route, navigation }: any) => {
  const { detailsUrl } = route.params;
  const [details, setDetails] = useState<any | null>(null);

  const fetchDetails = (url: string) => {
    axios
      .get(url)
      .then((response) => {
        setDetails(response.data.properties);
      })
      .catch((error) => {
        console.error(error);
      });
  };
  useEffect(() => {
    fetchDetails(detailsUrl);
  }, []);

  return (
    <SafeAreaView style={styles.insideContainer}>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 70,
        }}
      >
        <TouchableOpacity onPress={() => navigation.navigate("Home")}>
          <Image
            source={require("../../assets/backButton.png")}
            style={{ width: 30, height: 30 }}
          />
        </TouchableOpacity>
        <View>
          <Text style={{ fontSize: 20, color: "#004BA8" }}>
            Earthquake Details
          </Text>
        </View>
      </View>
      {details?.length !== 0 && (
        <View
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: 30,
          }}
        >
          <View
            style={{
              width: 200,
              height: 40,
              backgroundColor: getColorBasedOnMagnitude(details?.mag),
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 20,
              marginBottom: 40,
            }}
          >
            <Text
              style={{
                fontSize: 20,
                fontWeight: "bold",
                color: "white",
                textAlign: "center",
              }}
            >
              Magnitude: {details?.mag}
            </Text>
          </View>

          <DetailsCard title={"Title:"} value={details?.title} />
          <DetailsCard title="Place:" value={details?.place} />
          <DetailsCard
            title="Time:"
            value={new Date(details?.time).toLocaleString() || details?.time}
          />
          <DetailsCard title="Status:" value={details?.status} />
          <DetailsCard title="Tsunami risk:" value={details?.tsunami} />
        </View>
      )}
    </SafeAreaView>
  );
};

export const DetailsCard = ({
  title,
  value,
}: {
  title: string;
  value: string;
}) => {
  return (
    <View
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        borderBottomWidth: 1,
        borderBottomColor: "gray",
        padding: 10,
        width: "100%",
        height: 50,
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: "bold" }}>{title}</Text>
      <Text style={{ fontSize: 16 }}>{value}</Text>
    </View>
  );
};
