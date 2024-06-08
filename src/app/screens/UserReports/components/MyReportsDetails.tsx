import { useEffect, useState } from "react";
import { TouchableOpacity, View, Image, Text } from "react-native";

import axios from "axios";
import { SafeAreaView } from "react-native-safe-area-context";

import { Earthquake } from ".././../../common/utilities/Types";
import { styles } from "../../../common/styles/style";
import { DetailsCard } from "../../../common/components/DetailsCard";
import {
  getColorBasedOnMagnitude,
  showToastWithGravityAndOffset,
} from "../../../common/utilities/functions";

export const MyReportsDetails = ({ route, navigation }: any) => {
  const { detailsUrl } = route.params;

  const [details, setDetails] = useState<Earthquake | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchDetails = (url: string) => {
    setLoading(true);
    axios
      .get(url)
      .then((response) => {
        setDetails(response.data);
      })
      .catch(() => {
        setLoading(false);
        showToastWithGravityAndOffset({ mess: "Error fetching data" });
      })
      .finally(() => {
        setLoading(false);
      });
  };
  useEffect(() => {
    if (detailsUrl !== undefined)
      fetchDetails(
        `https://example.mockapi.io/earthquake/myReportedEarthquakes/${detailsUrl}`
      );
  }, [detailsUrl]);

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
        <TouchableOpacity onPress={() => navigation.navigate("MyReports")}>
          <Image
            source={require("../../../assets/backButton.png")}
            style={{ width: 30, height: 30 }}
          />
        </TouchableOpacity>
        <View>
          <Text style={{ fontSize: 20, color: "#004BA8" }}>
            Earthquake Details
          </Text>
        </View>
      </View>
      {details && !loading && (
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
          <DetailsCard title="Time:" value={details?.time as string} />
          <DetailsCard title="Status:" value={details?.status} />
          <DetailsCard title="Tsunami risk:" value={details?.tsunami} />
        </View>
      )}
    </SafeAreaView>
  );
};
