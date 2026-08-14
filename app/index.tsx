import { Text, View } from "react-native";
import { useLocation } from "./utils/useLocation";

export default function Index() {
  const { location, address, errorMsg } = useLocation();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 20 }}>Lat: {location?.coords.latitude}</Text>
      <Text style={{ fontSize: 20 }}>Lng: {location?.coords.longitude}</Text>
      <Text style={{ fontSize: 20 }}>Region: {address[0]?.region}</Text>
      <Text style={{ fontSize: 20, backgroundColor: "lightgreen" }}>Address: {address?.[0]?.formattedAddress}</Text>
    </View>
  );
}
