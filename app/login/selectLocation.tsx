import * as Location from "expo-location";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import MapView from "react-native-maps";

export default function SelectLocationScreen() {
  const [location, setLocation] = useState(null);
  const [placeName, setPlaceName] = useState("Fetching location...");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const mapRef = useRef(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setPlaceName("Permission denied");
        setLoading(false);
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});
      const coords = {
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      };
      setLocation(coords);
      await getPlaceName(coords.latitude, coords.longitude);
      setLoading(false);
    })();
  }, []);

  const getPlaceName = async (latitude, longitude) => {
    try {
      const geocode = await Location.reverseGeocodeAsync({ latitude, longitude });
      if (geocode.length > 0) {
        const { name, city } = geocode[0];
        setPlaceName(`${name || "Unnamed"}, ${city || ""}`);
      } else setPlaceName("Unknown place");
    } catch {
      setPlaceName("Error fetching place name");
    }
  };

  const handleMapPress = async (e) => {
    const { latitude, longitude } = e.nativeEvent.coordinate;
    setLocation({ latitude, longitude });
    await getPlaceName(latitude, longitude);
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#00B386" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerBox}>
        <Text style={styles.header}>Select Job Location</Text>
      </View>

      <TextInput
        style={styles.searchBar}
        placeholder="Search here to change location"
        value={search}
        onChangeText={setSearch}
      />

      <View style={{ flex: 1, overflow: "hidden", borderRadius: 15, margin: 10 }}>
        <MapView
          ref={mapRef}
          style={StyleSheet.absoluteFillObject}
          initialRegion={{
            latitude: location.latitude,
            longitude: location.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          onPress={handleMapPress}
          showsUserLocation={true}
        />

        {/* Fixed Center Marker */}
        <View style={styles.markerFixedContainer} pointerEvents="none">
          <View style={styles.markerBox}>
            <Text style={styles.markerText}>{placeName}</Text>
            <View style={styles.markerArrow} />
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={()=>router.push('/login/selectWorkplace')}>
        <Text style={styles.buttonText}>Proceed with selected location</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  headerBox: {
    backgroundColor: "#00B386",
    paddingVertical: 12,
    alignItems: "center",
  },
  header: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  searchBar: {
    margin: 10,
    borderColor: "#ddd",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  markerFixedContainer: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [{ translateX: -75 }, { translateY: -50 }], // keeps marker fully visible
    alignItems: "center",
  },
  markerBox: {
    backgroundColor: "#00B386",
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    alignItems: "center",
  },
  markerText: { color: "#fff", fontWeight: "600", textAlign: "center" },
  markerArrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 8,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderTopColor: "#00B386",
    marginTop: -1,
  },
  button: {
    backgroundColor: "#00B386",
    paddingVertical: 15,
    margin: 15,
    borderRadius: 30,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
});
