import { TouchableOpacity, View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../styles/style";
import { Icon } from "@rneui/base";
import { useCallback, useState } from "react";
import axios from "axios";
import { EarthquakeCard } from "../common/EarthquakeCard";
import { getColorBasedOnMagnitude } from "./Home";
import NavBar from "../common/NavBar";
import { useFocusEffect } from "@react-navigation/native";
import { getData, storeData } from "../../common/storage/localDataStorage";
import { showToastWithGravityAndOffset } from "../../common/functions";

export const MyReports = ({ navigation, route }: any) => {
  const [loading, setLoading] = useState(false);
  const [earthquakes, setEarthquakes] = useState<any[]>([]);

  const fetchEarthquakes = async (url: string) => {
    try {
      const response = await axios.get(url);
      setEarthquakes(response.data);
      storeData(response.data, "myReportedEarthquakes");
    } catch (error) {
      getData("myReportedEarthquakes").then((data) => {
        setEarthquakes(data);
      });
      showToastWithGravityAndOffset({
        mess: "Error fetching data",
      });
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchEarthquakes(
        `https://example.mockapi.io/earthquake/myReportedEarthquakes`
      );
      return () => setLoading(true);
    }, [])
  );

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
        <TouchableOpacity
          onPress={() => navigation.navigate("ReportEarthquake")}
        >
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
                mag={
                  (earthquake?.mag as number).toFixed(2) as unknown as number
                }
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
