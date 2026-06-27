import React, { useState, useMemo } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

export default function OrderItemsList({ items = [] }) {
  const [expanded, setExpanded] = useState(false);

  const visibleItems = useMemo(() => {
    return expanded ? items : items.slice(0, 2);
  }, [expanded, items]);

  const formatPrice = (value) => {
    return (Number(value) || 0).toLocaleString("vi-VN") + "₫";
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Order Items</Text>

      {visibleItems.map((item, index) => {
        const key = item.id || item.cartItemId || index;

        const unitPrice = Number(item.price ?? item.unitPrice ?? 0);
        const qty = Number(item.quantity ?? 0);
        const total = unitPrice * qty;

        return (
          <View key={key} style={styles.item}>
            <Image
              source={{ uri: item.image }}
              style={styles.image}
              resizeMode="cover"
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.name} numberOfLines={1}>
                {item.name}
              </Text>

              <Text style={styles.qty}>Qty: {qty}</Text>
            </View>

            <Text style={styles.price}>{formatPrice(total)}</Text>
          </View>
        );
      })}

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
