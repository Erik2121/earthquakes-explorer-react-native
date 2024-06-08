import { View } from "react-native";
import React from "react";
import { Icon } from "@rneui/themed";

export default function NavBar({ navigation }: any) {
  return (
    <View
      style={{
        display: "flex",
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        style={{
          backgroundColor: "#00a5e0",
          width: "100%",
          height: 50,
          borderRadius: 25,
          flexDirection: "row",
          bottom: 30,
        }}
      >
        <View
          style={{
            flex: 1,
            borderRadius: 25,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Icon
            name="home"
            onPress={() => navigation.navigate("Home")}
            containerStyle={{ width: "100%" }}
          />
        </View>
        <View
          style={{
            flex: 1,
            borderRadius: 25,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Icon
            name="list"
            onPress={() => navigation.navigate("MyReports")}
            containerStyle={{ width: "100%" }}
          />
        </View>
        <View
          style={{
            flex: 1,
            borderRadius: 25,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Icon
            name="settings"
            onPress={() => navigation.navigate("Settings")}
            containerStyle={{ width: "100%" }}
          />
        </View>
      </View>
    </View>
  );
}
