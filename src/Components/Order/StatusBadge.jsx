import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function StatusBadge({ status }) {
  const bg =
    status === "Completed"
      ? "#E8F5E9"
      : status === "Shipping"
        ? "#E3F2FD"
        : "#FFF3E0";

  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={styles.text}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  text: {
    fontSize: 11,
    fontWeight: "700",
    color: "#333",
  },
});
