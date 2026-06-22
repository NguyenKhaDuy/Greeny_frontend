import React, { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SearchBar({ data = [], onSearch }) {
  const [text, setText] = useState("");

  const handleSearch = (value) => {
    setText(value);

    if (!value || value.trim() === "") {
      onSearch && onSearch(data);
      return;
    }

    const keyword = value.toLowerCase().trim();

    const result = data.filter((item) =>
      item.title?.toLowerCase().includes(keyword),
    );

    onSearch && onSearch(result);
  };

  return (
    <View style={styles.box}>
      <Ionicons name="search" size={18} color="#888" />
      <TextInput
        value={text}
        onChangeText={handleSearch}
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
