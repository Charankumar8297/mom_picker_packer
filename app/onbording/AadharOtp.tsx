import { router } from "expo-router";
import { OtpInput } from "react-native-otp-entry";
import React from "react";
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

const AadharOtp = () => {
  const [otp, setOtp] = React.useState("");
  const isOtpComplete = otp.length === 6;

  return (
    <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{flex:1}}
      >
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View
        style={{
          flex: 1,
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          padding: 10,
        }}
      >
        <View>
          <View style={{ alignItems: "center", marginTop: 50 }}>
            <Text style={{ color: "#00A79B", fontSize: 38, fontWeight: 500 }}>
              mompharmacy
            </Text>
            <Text style={{ fontWeight: 400, fontSize: 24 }}>
              Operations Onboarding
            </Text>
          </View>
          <Text
            style={{
              textAlign: "center",
              fontSize: 24,
              fontWeight: 400,
              marginTop: 20,
            }}
          >
            Enter OTP
          </Text>
          <Text style={{ textAlign: "center", fontSize: 20, fontWeight: 300 }}>
            OTP sent to your aadhar
          </Text>
          <Text style={{ textAlign: "center", fontSize: 20, fontWeight: 300 }}>
            mobile number
          </Text>

          <Text
            style={{
              marginTop: 30,
              fontSize: 16,
              fontWeight: 400,
              textAlign: "center",
            }}
          >
            234456778944
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontWeight: 400,
              color: "#00A79B",
              textAlign: "center",
            }}
          >
            Edit Aadhar Number
          </Text>

          <View style={{ marginTop: 20 }}>  
            <OtpInput numberOfDigits={6} onTextChange={setOtp} placeholder="xxxxxx" />
          </View>
          {/* <TextInput
            style={{
              borderWidth: 2,
              borderColor: "green",
              backgroundColor: "#00A79B1A",
              marginTop: 30,
              borderRadius: 8,
              width: 280,
              height: 40,
              padding: 6,
              fontSize: 18,
            }}
            placeholder="X X X X X X X X X X"
          /> */}
          <Text style={{ marginTop: 30, textAlign: "center" }}>
            Wait for 60 seconds to{" "}
            <Text style={{ color: "#00A79B" }}>Resend OTP</Text>
          </Text>
        </View>
        <View>
          <TouchableOpacity onPress={()=> isOtpComplete && router.push("/onbording/PanNumber")}
            disabled={!isOtpComplete}>
            <Text
              style={{
                color: "white",
                padding: 10,
                textAlign: "center",
                borderRadius: 30,
                backgroundColor: "#00A79B",
                width: 300,
                height: 40,
                marginTop: 10,
                opacity: isOtpComplete ? 1 : 0.5,
              }}
            >
              Submit
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({});

export default AadharOtp;
