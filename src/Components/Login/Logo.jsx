import React from "react";
import { View, Image, Text, StyleSheet } from "react-native";
import logo from "../../../assets/Greeny_logo.png";

export default function Logo() {
  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} />
      <Text style={styles.title}>Welcome Back</Text>
      <Text style={styles.subtitle}>Login to continue to Greeny 🌿</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 25,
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
  },
});
