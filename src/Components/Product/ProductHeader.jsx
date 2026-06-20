import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ProductHeader() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Fresh Products</Text>
      <View style={{ width: 30 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1B1B1B",
  },
});
