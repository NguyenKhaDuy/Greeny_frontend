import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ActionCard({ icon, title }) {
  return (
    <Pressable style={styles.card}>
      <Ionicons name={icon} size={22} color="#2E7D32" />
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    marginHorizontal: 4,
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    elevation: 3,
  },

  text: {
    marginTop: 6,
    fontSize: 12,
    color: "#333",
  },
});
