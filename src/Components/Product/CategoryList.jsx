import React from "react";
import { FlatList, Pressable, Text, StyleSheet } from "react-native";

export default function CategoryList({ categories, active, setActive }) {
  return (
    <FlatList
      data={categories}
      horizontal
      keyExtractor={(i) => i}
      showsHorizontalScrollIndicator={false}
      style={{ marginTop: 15 }}
      renderItem={({ item }) => (
        <Pressable
          onPress={() => setActive(item)}
          style={[styles.chip, active === item && styles.active]}
        >
          <Text style={[styles.text, active === item && styles.textActive]}>
            {item}
          </Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#fff",
    borderRadius: 20,
    marginRight: 10,
    elevation: 2,
  },

  active: {
    backgroundColor: "#2E7D32",
  },

  text: {
    color: "#555",
    fontSize: 13,
  },

  textActive: {
    color: "#fff",
    fontWeight: "700",
  },
});
