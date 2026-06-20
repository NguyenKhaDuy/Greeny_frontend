import React from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SearchBar() {
  return (
    <View style={styles.searchBox}>
      <Ionicons name="search" size={18} color="#888" />
      <TextInput
        placeholder="Search something..."
        placeholderTextColor="#999"
        style={styles.searchInput}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    borderRadius: 14,
    height: 44,
    marginBottom: 20,
    elevation: 3,
  },

  searchInput: {
    marginLeft: 8,
    flex: 1,
    fontSize: 13,
  },
});
