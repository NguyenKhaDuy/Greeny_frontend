import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ProfileStats() {
  return (
    <View style={styles.row}>
      <Stat label="Orders" value="12" />
      <Stat label="Favorites" value="5" />
      <Stat label="Rating" value="4.9" />
    </View>
  );
}

const Stat = ({ label, value }) => (
  <View style={styles.box}>
    <Text style={styles.number}>{value}</Text>
    <Text style={styles.label}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: -20,
    marginHorizontal: 20,
    backgroundColor: "#fff",
    paddingVertical: 14,
    borderRadius: 16,
    elevation: 3,
  },

  box: {
    alignItems: "center",
  },

  number: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1B5E20",
  },

  label: {
    fontSize: 12,
    color: "#777",
  },
});
