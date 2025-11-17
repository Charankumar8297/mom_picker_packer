import { router } from "expo-router";
import React from "react";
import { OtpInput } from "react-native-otp-entry";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TouchableWithoutFeedback,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

const Otp = () => {

  const [otp, setOtp] = React.useState("");
  const isOtpComplete = otp.length === 6;

  return (
    <KeyboardAvoidingView
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    style={styles.container}>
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
              <Text style={{ fontWeight: 500, fontSize: 24 }}>
                Operations Onboarding
              </Text>
            </View>
            <Text
              style={{
                textAlign: "center",
                fontSize: 22,
                fontWeight: 400,
                marginTop: 35,
              }}
            >
              Enter OTP
            </Text>
            <Text style={{ textAlign: "center", fontSize: 18, marginTop: 10 }}>
              OTP sent to below mobile number
            </Text>

            <Text style={{ fontSize: 14, fontWeight: 400, textAlign: "center" }}>
              +91 7234586546{" "}
              <Text style={{ marginLeft: 20, color: "#00A79B", fontWeight: 500 }}>
                Edit Mobile Number
              </Text>
            </Text>

            <View style={{ marginTop: 20 }}>  
              <OtpInput numberOfDigits={6} onTextChange={setOtp} placeholder="xxxxxx" />
            </View>

            <Text style={{ marginTop: 30, fontWeight: 400, textAlign: "center" }}>
              Wait for 60 seconds to{" "}
              <Text style={{ color: "#00A79B", fontWeight: 500 }}>Resend OTP</Text>
            </Text>
          </View>
          <View>
            <TouchableOpacity onPress={()=> isOtpComplete && router.push("/onbording/Details")}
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

const styles = StyleSheet.create({
  container: {flex: 1}
});

export default Otp;
