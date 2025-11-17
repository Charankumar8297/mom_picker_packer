import { router } from "expo-router";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  TouchableWithoutFeedback,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

const Operations = () => {
  const [mobileNumber, setMobileNumber] = useState("");
  const isValidMobileNumber = mobileNumber.length === 10;
  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={{flex:1, justifyContent: "flex-start"}}>
          <View style={{alignItems: "center"}}>
            <View style={{marginTop:50, alignItems: "center"}}>
              <Text style={styles.logo}>mompharmacy</Text>
              <Text style={styles.heading}>Operations Onboarding</Text>
            </View>
            <Text style={styles.subheading}>Let's get started</Text>
            <Text style={styles.subtitle}>Log In or Sign Up</Text>
            <Text style={styles.instruction}>
              Enter your valid 10 digit mobile number
            </Text>
            <TextInput
              style={{...styles.input}} 
              placeholder=  "+91 X X X X X X X X X X"
              placeholderTextColor="#999"
              keyboardType="number-pad"
              value={mobileNumber}
              onChangeText={setMobileNumber}
              maxLength={10}
            />
          </View>

          <View style={{alignItems: "center", justifyContent: "flex-end", marginTop: "auto"}}>
            <Text style={{ textAlign: "center", }}>
              By clicking, I accept the{" "}
              <Text style={styles.link}>terms of services</Text> and{" "}
              <Text style={styles.link}>privacy policy</Text>.
            </Text>
            <TouchableOpacity 
              onPress={() => isValidMobileNumber && router.push("/onbording/Otp")} 
              style={{ marginBottom: 10 }}
              disabled={!isValidMobileNumber}
            >
              <Text style={{...styles.button, opacity: isValidMobileNumber ? 1 : 0.5}}>Get OTP</Text>
            </TouchableOpacity>
          </View>

        </View>  
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 10,
  },
  logo: { color: "#00A79B", fontSize: 38, fontWeight: "500" },
  heading: { fontWeight: "500", fontSize: 24 },
  subheading: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: "700",
    marginTop: 20,
  },
  subtitle: { textAlign: "center", fontSize: 20 },
  instruction: { marginTop: 30, fontSize: 16, fontWeight: "400" },
  input: {
    borderWidth: 2,
    borderColor: "green",
    backgroundColor: "#00A79B1A",
    marginTop: 30,
    borderRadius: 8,
    width: 280,
    height: 40,
    padding: 6,
    fontSize: 18,
  },
  link: { color: "#00A79B", textDecorationLine: "underline" },
  button: {
    color: "white",
    padding: 10,
    textAlign: "center",
    borderRadius: 30,
    backgroundColor: "#00A79B",
    width: 300,
    height: 40,
    marginTop: 10,
  },
});

export default Operations;
