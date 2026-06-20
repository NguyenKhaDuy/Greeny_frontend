import React from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SearchBar() {
  return (
    <View style={styles.box}>
      <Ionicons name="search" size={18} color="#888" />
      <TextInput
        placeholder="Search vegetables, fruits..."
        placeholderTextColor="#999"
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginTop: 15,
    paddingHorizontal: 12,
    borderRadius: 14,
    height: 46,
    elevation: 3,
  },

  input: {
    marginLeft: 8,
    flex: 1,
  },
});
