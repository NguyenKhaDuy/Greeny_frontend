import React, { useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

export default function OrderItemsList({ items = [] }) {
  const [expanded, setExpanded] = useState(false);

  const visibleItems = expanded ? items : items.slice(0, 2);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Order Items</Text>

      {visibleItems.map((item) => (
        <View key={item.id} style={styles.item}>
          <Image source={{ uri: item.image }} style={styles.image} />

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.qty}>Qty: {item.quantity}</Text>
          </View>

          <Text style={styles.price}>
            {(item.price * item.quantity).toLocaleString()}₫
          </Text>
        </View>
      ))}

      {items.length > 2 && (
        <TouchableOpacity
          onPress={() => setExpanded(!expanded)}
          style={styles.toggleBtn}
        >
          <Text style={styles.toggleText}>
            {expanded ? "Show less" : `Show more (${items.length - 2})`}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    padding: 14,
  },

  title: {
    fontWeight: "800",
    marginBottom: 10,
    fontSize: 14,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  image: {
    width: 50,
    height: 50,
    borderRadius: 10,
    marginRight: 10,
    backgroundColor: "#eee",
  },

  name: {
    fontWeight: "600",
    fontSize: 13,
    color: "#222",
  },

  qty: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },

  price: {
    fontWeight: "700",
    color: "#2E7D32",
  },

  toggleBtn: {
    marginTop: 6,
    alignItems: "center",
  },

  toggleText: {
    color: "#2E7D32",
    fontWeight: "700",
    fontSize: 13,
  },
});
