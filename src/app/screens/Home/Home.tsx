import React, { useState } from "react";
import { useCallback, useEffect } from "react";
import { View, Text, TouchableOpacity, Image, FlatList } from "react-native";

import axios from "axios";
import RNPickerSelect from "react-native-picker-select";
import { useFocusEffect } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

import { FIREBASE_AUTH } from "../../../Firebase";

import { styles } from "../../common/styles/style";
import NavBar from "../../common/components/NavBar";
import { EarthquakeCard } from "../../common/components/EarthquakeCard";
import {
  getColorBasedOnMagnitude,
  showToastWithGravityAndOffset,
} from "../../common/utilities/functions";

export const Home = ({ navigation }: any) => {
  const [selectMagnitude, setSelectMagnitude] = useState<string | null>(null);
  const [selectPeriod, setSelectPeriod] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [earthquakes, setEarthquakes] = useState<any[]>([]);

  const placeholder = {
    label: "Select an option...",
    value: null,
  };

  const options = [
    { label: "Any", value: "all" },
    { label: "4.5+", value: "4.5" },
    { label: "2.5+", value: "2.5" },
    { label: "1+", value: "1.0" },
  ];

  const period = [
    { label: "Past hour", value: "hour" },
    { label: "Past day", value: "day" },
    { label: "Past week", value: "week" },
    { label: "Past month", value: "month" },
  ];

  const fetchEarthquakes = (url: string) => {
    setLoading(true);
    axios
      .get(url)
      .then((response) => {
        // USGS leaves the magnitude empty for some events
        setEarthquakes(
          response.data.features.filter(
            (earthquake: any) => earthquake.properties.mag !== null
          )
        );
      })
      .catch(() => {
        showToastWithGravityAndOffset({ mess: "Error fetching data" });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useFocusEffect(
    useCallback(() => {
      setSelectMagnitude(null);
      setSelectPeriod(null);
      return () => setEarthquakes([]);
    }, [])
  );

  useEffect(() => {
    if (selectMagnitude && selectPeriod)
      fetchEarthquakes(
        `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/${selectMagnitude}_${selectPeriod}.geojson`
      );
  }, [selectMagnitude, selectPeriod]);

  return (
    <SafeAreaView style={styles.insideContainer}>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <TouchableOpacity onPress={() => navigation.navigate("Account")}>
          <Image
            source={require("../../assets/account.png")}
            style={{ width: 19, height: 19 }}
          />
        </TouchableOpacity>
        <Text>Home</Text>
        <TouchableOpacity onPress={() => FIREBASE_AUTH.signOut()}>
          <Text style={{ color: "#004BA8" }}>Logout</Text>
        </TouchableOpacity>
      </View>
      <View
        style={{
          marginTop: 15,
        }}
      >
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          {period.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={{
                backgroundColor:
                  selectPeriod === item.value ? "#004BA8" : "#E0E0E0",
                padding: 6,
                borderRadius: 5,
              }}
              onPress={() => setSelectPeriod(item.value)}
            >
              <Text>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <View
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              marginBottom: 0,
              marginTop: 20,
              fontSize: 20,
              fontWeight: "bold",
              color: "#004BA8",
            }}
          >
            Magnitude
          </Text>
          <RNPickerSelect
            placeholder={placeholder}
            items={options}
            onValueChange={(value) => setSelectMagnitude(value)}
            value={selectMagnitude}
          />
        </View>
        <View
          style={{
            height: "75%",
            width: "100%",
          }}
        >
          {earthquakes.length === 0 ? (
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
            <FlatList
              style={{
                height: "100%",
                width: "100%",
              }}
              data={earthquakes}
              keyExtractor={(earthquake) => earthquake.id}
              renderItem={({ item: earthquake }) => (
                <EarthquakeCard
                  color={getColorBasedOnMagnitude(earthquake.properties.mag)}
                  title={earthquake.properties.place}
                  mag={earthquake.properties.mag.toFixed(2)}
                  detailsPageUrl={earthquake?.properties.detail}
                  navigation={navigation}
                />
              )}
            />
          )}
        </View>
      </View>

      <NavBar navigation={navigation} />
    </SafeAreaView>
  );
};
