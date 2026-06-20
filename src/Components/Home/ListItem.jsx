import React from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ListItem({ title }) {
  return (
    <Pressable style={styles.item}>
      <View style={styles.left}>
        <Ionicons name="chevron-forward" size={18} color="#2E7D32" />
        <Text style={styles.text}>{title}</Text>
      </View>

      <Ionicons name="arrow-forward" size={18} color="#999" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: "center",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
  },

  text: {
    marginLeft: 8,
    fontSize: 13,
    color: "#333",
  },
});
