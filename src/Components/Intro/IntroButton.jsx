import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";

export function NextButton() {
  return (
    <View style={styles.btn}>
      <Text style={styles.text}>Next</Text>
    </View>
  );
}

export function DoneButton() {
  return (
    <View style={styles.btn}>
      <Text style={styles.text}>Start</Text>
    </View>
  );
}

export function SkipButton() {
  return (
    <View style={styles.skip}>
      <Text style={styles.skipText}>Skip</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: "#2E7D32",
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 25,
  },

  text: {
    color: "#fff",
    fontWeight: "700",
  },

  skip: {
    paddingHorizontal: 10,
    marginTop: 12,
  },

  skipText: {
    color: "#fff",
    fontWeight: "600",
  },
});
