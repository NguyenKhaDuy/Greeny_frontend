import React, { useEffect, useRef } from "react";
import { FlatList, TouchableOpacity, Text, StyleSheet } from "react-native";

export default function CategoryList({ categories, active, setActive }) {
  const listRef = useRef(null);

  useEffect(() => {
    const index = categories.findIndex((item) => item.caId === active);

    if (index >= 0) {
      listRef.current?.scrollToIndex({
        index,
        animated: true,
        viewPosition: 0.5,
      });
    }
  }, [active, categories]);

  return (
    <FlatList
      ref={listRef}
      data={categories}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.caId.toString()}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => {
        const isActive = active === item.caId;

        return (
          <TouchableOpacity
            onPress={() => setActive(item)}
            style={[styles.chip, isActive && styles.active]}
          >
            <Text style={[styles.text, isActive && styles.textActive]}>
              {item.title}
            </Text>
          </TouchableOpacity>
        );
      }}
      getItemLayout={(_, index) => ({
        length: 100,
        offset: 100 * index,
        index,
      })}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    paddingRight: 16,
  },

  chip: {
    backgroundColor: "#fff",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  active: {
    backgroundColor: "#2E7D32",
    borderColor: "#2E7D32",
  },

  text: {
    color: "#555",
    fontWeight: "500",
  },

  textActive: {
    color: "#fff",
    fontWeight: "700",
  },
});
