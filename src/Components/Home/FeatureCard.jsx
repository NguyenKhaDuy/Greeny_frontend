import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function FeatureCard() {
  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>Eco Score</Text>
        <Text style={styles.desc}>Your activity is improving today 🌱</Text>
      </View>

      <View style={styles.scoreBox}>
        <Text style={styles.score}>85</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#E8F5E9",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
  },

  title: {
    fontSize: 15,
    fontWeight: "700",
    color: "#2E7D32",
  },

  desc: {
    fontSize: 12,
    color: "#555",
    marginTop: 4,
  },

  scoreBox: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#2E7D32",
    justifyContent: "center",
    alignItems: "center",
  },

  score: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});
