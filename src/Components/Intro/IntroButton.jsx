import React from "react";
import { View, Text, StyleSheet } from "react-native";

export function NextButton() {
  return (
    <View style={styles.primaryBtn}>
      <Text style={styles.primaryText}>Next</Text>
    </View>
  );
}

export function DoneButton() {
  return (
    <View style={styles.primaryBtn}>
      <Text style={styles.primaryText}>Start</Text>
    </View>
  );
}

export function SkipButton() {
  return (
    <View style={styles.skipBtn}>
      <Text style={styles.skipText}>Skip</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  primaryBtn: {
    backgroundColor: "#1B5E20",
    paddingVertical: 12,
    paddingHorizontal: 26,
    borderRadius: 30,

    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },

  primaryText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  skipBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,

    backgroundColor: "rgba(255,255,255,0.12)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",

    alignSelf: "center",
  },

  skipText: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
});