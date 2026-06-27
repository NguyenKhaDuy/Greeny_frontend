import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const formatVND = (value) => {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(Number(value) || 0);
};

export default function OrderSummary({
  subtotal = 0,
  itemCount = 0,
  checkedItems = [],
  discount = 0,
}) {
  const navigation = useNavigation();

  const total = Math.max(subtotal - discount, 0);

  return (
    <View style={styles.summary}>
      <Text style={styles.title}>Order Summary</Text>

      <Row label="Items" value={itemCount} />
      <Row label="Subtotal" value={formatVND(subtotal)} />
      <Row label="Shipping" value="Free" />

      {/* DISCOUNT */}
      <Row
        label="Discount"
        value={`- ${formatVND(discount)}`}
        color="#E53935"
      />

      <View style={styles.divider} />

      <View style={styles.totalRow}>
        <Text style={styles.total}>Total</Text>
        <Text style={styles.totalValue}>{formatVND(total)}</Text>
      </View>

      <TouchableOpacity
        style={styles.btn}
        onPress={() =>
          navigation.navigate("Checkout", {
            items: checkedItems,
            subtotal,
            itemCount,
            discount,
            total,
          })
        }
      >
        <Ionicons name="card-outline" color="#fff" size={18} />
        <Text style={styles.btnText}>Checkout</Text>
      </TouchableOpacity>
    </View>
  );
}

const Row = ({ label, value, color }) => (
  <View style={styles.row}>
    <Text style={[styles.label, color && { color }]}>{label}</Text>
    <Text style={[styles.value, color && { color }]}>{value}</Text>
  </View>
);

// const Row = ({ label, value }) => (
//   <View style={styles.row}>
//     <Text style={styles.label}>{label}</Text>
//     <Text style={styles.value}>{value}</Text>
//   </View>
// );

const styles = StyleSheet.create({
  summary: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  title: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  label: { color: "#555" },
  value: { fontWeight: "600" },

  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 10,
  },

  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  total: {
    fontSize: 15,
    fontWeight: "700",
  },

  totalValue: {
    color: "#2E7D32",
    fontWeight: "800",
  },

  btn: {
    marginTop: 14,
    backgroundColor: "#2E7D32",
    padding: 12,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  btnText: {
    color: "#fff",
    marginLeft: 6,
    fontWeight: "600",
  },
});
