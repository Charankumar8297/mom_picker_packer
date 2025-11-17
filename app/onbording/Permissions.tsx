import EvilIcons from "@expo/vector-icons/EvilIcons";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Permissions() {
  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <TouchableOpacity>
          <View style={styles.center}>
            <MaterialIcons name="phone-android" size={44} color="#00A79B" />
            <Text style={styles.title}>We need the following</Text>
            <Text style={styles.title}>Permissions to serve you better</Text>
          </View>
        </TouchableOpacity>

        {/* Location */}
        <View style={styles.section}>
          <View style={styles.row}>
            <EvilIcons name="location" size={34} color="#00A79B" />
            <Text style={styles.subtitle}>Location</Text>
          </View>
          <Text>We need this permission to find</Text>
          <Text>surface location and allocate orders</Text>
        </View>

        {/* Camera */}
        <TouchableOpacity>
          <View style={styles.section}>
            <View style={styles.row}>
              <FontAwesome6 name="camera" size={24} color="#00A79B" />
              <Text style={styles.subtitle}>Camera</Text>
            </View>
            <Text>We need this permission to scan</Text>
            <Text>QR codes and take pictures</Text>
          </View>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => router.push("/onbording/Operations")}>
        <Text style={styles.button}>Let's get started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
  },
  topContainer: {
    marginTop: 50,
    padding: 20,
    alignItems: "center",
  },
  center: {
    flexDirection: "column",
    alignItems: "center",
  },
  title: {
    fontWeight: "500",
    fontSize: 18,
    textAlign: "center",
  },
  subtitle: {
    fontWeight: "500",
    fontSize: 20,
  },
  section: {
    flexDirection: "column",
    marginTop: 25,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
  },
  button: {
    padding: 10,
    borderRadius: 30,
    backgroundColor: "#00A79B",
    width: 300,
    height: 40,
    color: "white",
    textAlign: "center",
  },
});
