import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function OrderSummary() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Order Summary</Text>

      <View style={styles.row}>
        <Text>Subtotal</Text>
        <Text>120.000₫</Text>
      </View>

      <View style={styles.row}>
        <Text>Shipping</Text>
        <Text>15.000₫</Text>
      </View>

      <View style={styles.row}>
        <Text style={{ color: "#E53935" }}>Discount</Text>
        <Text style={{ color: "#E53935" }}>-10.000₫</Text>
      </View>

      <View style={[styles.row, styles.total]}>
        <Text style={{ fontWeight: "800" }}>Total</Text>
        <Text style={{ fontWeight: "800", color: "#2E7D32" }}>125.000₫</Text>
      </View>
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
  title: { fontWeight: "800", marginBottom: 10 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  total: {
    borderTopWidth: 1,
    borderColor: "#eee",
    marginTop: 12,
    paddingTop: 10,
  },
});
