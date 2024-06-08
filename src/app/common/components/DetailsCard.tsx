import { View, Text } from "react-native";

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
