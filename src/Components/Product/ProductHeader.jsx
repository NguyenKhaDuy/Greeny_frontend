import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProductHeader({ total = null }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.greeting}>🌿 Greeny Store</Text>

        <Text style={styles.title}>Discover Plants</Text>

        <Text style={styles.subtitle}>
          Find the perfect plants for your home and workspace.
        </Text>
      </View>

      <View style={styles.badge}>
        <Ionicons name="leaf" size={18} color="#2E7D32" />
        <Text style={styles.badgeText}>
          {total !== null ? total : "Collection"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    marginBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  greeting: {
    fontSize: 14,
    color: "#2E7D32",
    fontWeight: "700",
    marginBottom: 4,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#1A1A1A",
  },

  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#7A7A7A",
    lineHeight: 20,
    width: 220,
  },

  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },

  badgeText: {
    marginLeft: 6,
    fontWeight: "700",
    color: "#2E7D32",
    fontSize: 13,
  },
});
