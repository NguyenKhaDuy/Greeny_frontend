import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

import LoginButton from "./LoginButton";
import LoginInput from "./LoginInput"

export default function LoginForm({ navigation }) {
  return (
    <View style={styles.form}>
      <LoginInput placeholder="Email" placeholderTextColor="#888" />
      <LoginInput
        placeholder="Password"
        placeholderTextColor="#888"
        secureTextEntry
      />

      <LoginButton
        title="Login"
        onPress={() =>
          navigation.reset({
            index: 0,
            routes: [{ name: "MainApp" }],
          })
        }
      />

      <TouchableOpacity>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={{ color: "#444" }}>Don't have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Register")}>
          <Text style={styles.signup}> Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    width: "100%",
  },
  forgot: {
    textAlign: "center",
    marginTop: 15,
    color: "#2E7D32",
    fontWeight: "500",
  },
  footer: {
    flexDirection: "row",
    marginTop: 30,
    justifyContent: "center",
  },
  signup: {
    color: "#2E7D32",
    fontWeight: "700",
  },
});
