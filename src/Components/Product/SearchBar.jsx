import React, { useEffect, useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SearchBar({ value = "", onSearch }) {
  const [text, setText] = useState(value);

  useEffect(() => {
    setText(value);
  }, [value]);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch && onSearch(text.trim());
    }, 500); // debounce 500ms

    return () => clearTimeout(timer);
  }, [text]);

  return (
    <View style={styles.box}>
      <Ionicons name="search" size={20} color="#777" />

      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Search plants..."
        placeholderTextColor="#999"
        style={styles.input}
        returnKeyType="search"
        clearButtonMode="while-editing"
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
    marginBottom: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
    height: 50,

    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: "#222",
  },
});
