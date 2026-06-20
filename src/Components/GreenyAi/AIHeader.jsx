import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function AIHeader() {
  return (
    <LinearGradient colors={["#1B5E20", "#43A047"]} style={styles.header}>
      <Ionicons name="leaf" size={22} color="#fff" />
      <Text style={styles.title}>Greeny AI</Text>
      <Ionicons name="sparkles" size={20} color="#fff" />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 90,
    paddingHorizontal: 16,
    paddingTop: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});
