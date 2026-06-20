import React from "react";
import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProductCard({ item, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <Text style={styles.name} numberOfLines={1}>
        {item.name}
      </Text>

      <Text style={styles.price}>{item.price}</Text>

      <Pressable style={styles.button}>
        <Ionicons name="add" size={16} color="#fff" />
        <Text style={styles.btnText}>Add</Text>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#fff",
    margin: 6,
    borderRadius: 18,
    padding: 10,
    elevation: 4,
  },

  image: {
    width: "100%",
    height: 120,
    borderRadius: 14,
  },

  name: {
    marginTop: 8,
    fontWeight: "700",
  },

  price: {
    color: "#2E7D32",
    fontWeight: "700",
    marginTop: 4,
  },

  button: {
    marginTop: 10,
    backgroundColor: "#2E7D32",
    paddingVertical: 8,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  btnText: {
    color: "#fff",
    marginLeft: 5,
    fontWeight: "600",
  },
});
