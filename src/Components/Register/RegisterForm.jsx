import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

import RegisterInput from "./RegisterInput";
import RegisterButton from "./RegisterButton";

export default function RegisterForm({ navigation }) {
  return (
    <View style={styles.form}>
      <RegisterInput placeholder="Full Name" placeholderTextColor="#888" />
      <RegisterInput placeholder="Email" placeholderTextColor="#888" />
      <RegisterInput
        placeholder="Password"
        placeholderTextColor="#888"
        secureTextEntry
      />
      <RegisterInput
        placeholder="Confirm Password"
        placeholderTextColor="#888"
        secureTextEntry
      />

      <RegisterButton title="Register" onPress={() => {}} />

      <View style={styles.footer}>
        <Text style={{ color: "#444" }}>Already have an account?</Text>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.login}> Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    width: "100%",
  },
  footer: {
    flexDirection: "row",
    marginTop: 25,
    justifyContent: "center",
  },
  login: {
    color: "#2E7D32",
    fontWeight: "700",
  },
});
