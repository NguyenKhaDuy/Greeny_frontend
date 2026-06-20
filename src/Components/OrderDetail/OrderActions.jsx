import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function OrderActions() {
  return (
    <View style={styles.wrap}>
      <TouchableOpacity style={styles.primary}>
        <Text style={styles.primaryText}>Track Order</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondary}>
        <Text style={styles.secondaryText}>Buy Again</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 16,
    gap: 10,
  },

  primary: {
    backgroundColor: "#2E7D32",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  primaryText: {
    color: "#fff",
    fontWeight: "700",
  },

  secondary: {
    borderWidth: 1,
    borderColor: "#2E7D32",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  secondaryText: {
    color: "#2E7D32",
    fontWeight: "700",
  },
});
