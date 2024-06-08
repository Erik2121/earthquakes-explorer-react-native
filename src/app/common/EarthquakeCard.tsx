import { Text, TouchableOpacity, View } from "react-native";

interface EarthquakeCardProps {
  color: string;
  title: string;
  mag: number;
  detailsPageUrl: string;
  navigationPage?: string;
  navigation: any;
}

export const EarthquakeCard = ({
  color,
  title,
  mag,
  detailsPageUrl,
  navigation,
  navigationPage = "EarthquakeDetails",
}: EarthquakeCardProps) => {
  return (
    <View
      style={{
        width: "100%",
        height: 90,
        backgroundColor: "#99CCFF",
        marginTop: 5,
        borderRadius: 10,
        padding: 10,
      }}
    >
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <View
          style={{
            backgroundColor: color,
            width: 60,
            height: 60,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 30,
          }}
        >
          <Text style={{ fontSize: 20, fontWeight: "bold", color: "white" }}>
            {mag}
          </Text>
        </View>
        <View
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            height: "100%",
            padding: 2,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: "bold", color: "white" }}>
            {title}
          </Text>
          <TouchableOpacity
            style={{
              width: 100,
              height: 20,
              backgroundColor: color,
              borderRadius: 5,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
            onPress={() =>
              navigation.navigate(navigationPage, {
                detailsUrl: detailsPageUrl,
              })
            }
          >
            <Text style={{ color: "white", fontWeight: "bold" }}>
              View Details
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
