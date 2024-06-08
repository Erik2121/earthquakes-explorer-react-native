import { TouchableOpacity, View, Image, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../styles/style";
import { Icon } from "@rneui/base";
import { useEffect, useState } from "react";
import axios from "axios";
import { EarthquakeCard } from "../common/EarthquakeCard";
import { getColorBasedOnMagnitude } from "./Home";
import NavBar from "../common/NavBar";

export const MyReports = ({ navigation }: any) => {
  const [loading, setLoading] = useState(false);
  const [earthquakes, setEarthquakes] = useState<any[]>([]);

  const fetchEarthquakes = (url: string) => {
    axios
      .get(url)
      .then((response) => {
        setEarthquakes(response.data);
      })
      .catch((error) => {
        setLoading(false);
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchEarthquakes(
      `https://example.mockapi.io/earthquake/myReportedEarthquakes`
    );
  }, []);

  return (
    <SafeAreaView style={styles.insideContainer}>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <View>
          <Text style={{ fontSize: 20, color: "#004BA8" }}>
            My Reported Earthquakes
          </Text>
        </View>
        <TouchableOpacity>
          <Icon name="add" size={25} style={{ marginBottom: -3 }} />
        </TouchableOpacity>
      </View>
      <View
        style={{
          height: "87%",
          width: "100%",
          marginTop: 30,
        }}
      >
        {earthquakes?.length == 0 ? (
          <Text
            style={{
              marginTop: 200,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            {loading ? "Loading..." : "No earthquakes found for this period"}
          </Text>
        ) : (
          <ScrollView
            style={{
              height: "100%",
              width: "100%",
            }}
          >
            {earthquakes?.map((earthquake, index) => (
              <EarthquakeCard
                key={index}
                color={getColorBasedOnMagnitude(earthquake.mag)}
                title={earthquake.place}
                mag={earthquake.mag.toFixed(2)}
                detailsPageUrl={earthquake.id}
                navigationPage="MyReportsDetails"
                navigation={navigation}
              />
            ))}
          </ScrollView>
        )}
      </View>
      <NavBar navigation={navigation} />
    </SafeAreaView>
  );
};
