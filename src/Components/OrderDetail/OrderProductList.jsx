import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function OrderProductList({ items }) {
  return (
    <View>
      <Text style={styles.title}>Products</Text>

      {items.map((item, i) => (
        <View key={i} style={styles.row}>
          <Image source={{ uri: item.image }} style={styles.img} />

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.qty}>Qty: {item.qty}</Text>
          </View>

          <Text style={styles.price}>
            {(item.price * item.qty).toLocaleString()}₫
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 12,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  img: {
    width: 55,
    height: 55,
    borderRadius: 12,
    marginRight: 12,
  },

  name: {
    fontWeight: "600",
  },

  qty: {
    color: "#777",
  },

  price: {
    fontWeight: "700",
    color: "#2E7D32",
  },
});
