import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function OrderSummary({ total, shipping }) {
  return (
    <View>
      <Text style={styles.title}>Summary</Text>

      <View style={styles.row}>
        <Text>Subtotal</Text>
        <Text>{total.toLocaleString()}₫</Text>
      </View>

      <View style={styles.row}>
        <Text>Shipping</Text>
        <Text>{shipping.toLocaleString()}₫</Text>
      </View>

      <View style={[styles.row, styles.total]}>
        <Text style={{ fontWeight: "700" }}>Total</Text>
        <Text style={styles.totalText}>
          {(total + shipping).toLocaleString()}₫
        </Text>
      </View>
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
    justifyContent: "space-between",
    marginVertical: 6,
  },

  total: {
    borderTopWidth: 1,
    borderColor: "#eee",
    paddingTop: 10,
    marginTop: 10,
  },

  totalText: {
    fontWeight: "800",
    color: "#2E7D32",
  },
});
