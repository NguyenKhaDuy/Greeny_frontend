import React from "react";
import { View, Image, Text, StyleSheet } from "react-native";
import logo from "../../../assets/Greeny_logo.png";

export default function RegisterLogo() {
  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} />

      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>
        Join Greeny and explore fresh plants 🌿
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 20,
  },
  logo: {
    width: 180,
    height: 180,
    resizeMode: "contain",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1B1B1B",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 6,
    textAlign: "center",
  },
});
