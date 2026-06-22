import React from "react";
import { ScrollView, TouchableOpacity, Text, StyleSheet } from "react-native";

export default function CategoryList({ categories, active, setActive }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {categories.map((item) => {
        const isActive = active === item.caId;

        return (
          <TouchableOpacity
            key={item.caId}
            onPress={() => setActive(item)}
            style={{
              padding: 10,
              borderRadius: 20,
              marginRight: 10,
              marginTop: 10,
              marginBottom: 10,
              backgroundColor: isActive ? "#2E7D32" : "#fff",
            }}
          >
            <Text style={{ color: isActive ? "#fff" : "#000" }}>
              {item.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 4,
  },

  chip: {
    backgroundColor: "#fff",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 25,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    elevation: 2,
  },

  active: {
    backgroundColor: "#2E7D32",
    borderColor: "#2E7D32",
    elevation: 4,
  },

  text: {
    fontSize: 14,
    color: "#555",
    fontWeight: "500",
  },

  textActive: {
    color: "#fff",
    fontWeight: "700",
  },
});
