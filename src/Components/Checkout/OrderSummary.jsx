import React, { useMemo } from "react";
import { View, Text, StyleSheet } from "react-native";

const formatVND = (value) => {
  return (Number(value) || 0).toLocaleString("vi-VN") + "₫";
};

export default function OrderSummary({
  subtotal = 0,
  shipping = 0,
  discount = 0,
  total,
}) {
  const finalTotal = useMemo(() => {
    if (typeof total === "number") return total;
    return Math.max(subtotal + shipping - discount, 0);
  }, [subtotal, shipping, discount, total]);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Order Summary</Text>

      <Row label="Subtotal" value={formatVND(subtotal)} />

      <Row
        label="Shipping"
        value={shipping === 0 ? "Free" : formatVND(shipping)}
      />

      <Row
        label="Discount"
        value={`- ${formatVND(discount)}`}
        color="#E53935"
      />

      <View style={styles.divider} />

      <View style={styles.total}>
        <Text style={styles.totalText}>Total</Text>
        <Text style={styles.totalValue}>{formatVND(finalTotal)}</Text>
      </View>
    </View>
  );
}

const Row = ({ label, value, color }) => (
  <View style={styles.row}>
    <Text style={[styles.label, color && { color }]}>{label}</Text>
    <Text style={[styles.value, color && { color }]}>{value}</Text>
  </View>
);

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

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },

  label: {
    color: "#444",
  },

  value: {
    fontWeight: "600",
  },

  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 12,
  },

  total: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  totalText: {
    fontWeight: "800",
    fontSize: 15,
  },

  totalValue: {
    fontWeight: "900",
    color: "#2E7D32",
    fontSize: 16,
  },
});
