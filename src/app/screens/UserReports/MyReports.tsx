import { useCallback, useEffect, useState } from "react";
import { TouchableOpacity, View, Text, ScrollView } from "react-native";

import axios from "axios";
import { Icon, Input } from "@rneui/base";
import { useFocusEffect } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Earthquake } from "../../common/utilities/Types";
import { styles } from "../../common/styles/style";
import NavBar from "../../common/components/NavBar";
import { EarthquakeCard } from "../../common/components/EarthquakeCard";
import { getColorBasedOnMagnitude } from "../../common/utilities/functions";
import { getData, storeData } from "../../common/utilities/localDataStorage";
import { showToastWithGravityAndOffset } from "../../common/utilities/functions";

export const MyReports = ({ navigation }: any) => {
  const [loading, setLoading] = useState(false);
  const [earthquakes, setEarthquakes] = useState<Earthquake[]>([]);
  const [search, setSearch] = useState("");

  const fetchEarthquakes = async (url: string) => {
    setLoading(true);
    try {
      const response = await axios.get(url);
      setEarthquakes(response.data);
      storeData(response.data, "myReportedEarthquakes");
    } catch (error) {
      getData("myReportedEarthquakes").then((data) => {
        setEarthquakes(data);
      });
      setLoading(false);
      showToastWithGravityAndOffset({
        mess: "Error fetching data",
      });
    } finally {
      setLoading(false);
    }
  };

  const searchEarthquakes = (search: string) => {
    const filteredEarthquakes = earthquakes.filter((earthquake) =>
      earthquake.place.toLowerCase().includes(search.toLowerCase())
    );
    setEarthquakes(filteredEarthquakes);
  };

  useEffect(() => {
    if (search !== "") searchEarthquakes(search);
    else
      fetchEarthquakes(
        `https://example.mockapi.io/earthquake/myReportedEarthquakes`
      );
  }, [search]);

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
      <View>
        <Input
          placeholder="Start typing to search"
          style={{
            width: "90%",
            marginTop: 10,
            marginLeft: "auto",
            marginRight: "auto",
          }}
          value={search}
          onChangeText={(text) => setSearch(text)}
        />
      </View>
      <View
        style={{
          height: "79%",
          width: "100%",
          marginTop: 20,
        }}
      >
        {earthquakes?.length == 0 || loading ? (
          <Text
            style={{
              marginTop: 200,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            {loading ? "Loading..." : "No earthquakes found"}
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
                mag={(earthquake?.mag).toFixed(2) as unknown as number}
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
