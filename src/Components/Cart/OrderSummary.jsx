import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function OrderSummary({ cart, total }) {
  const navigation = useNavigation();
  return (
    <View style={styles.summary}>
      <Text style={styles.title}>Order Summary</Text>

      <Row label="Items" value={cart.filter((i) => i.checked).length} />
      <Row label="Subtotal" value={`$${total}`} />
      <Row label="Shipping" value="Free" />

      <View style={styles.divider} />

      <View style={styles.totalRow}>
        <Text style={styles.total}>Total</Text>
        <Text style={styles.totalValue}>${total}</Text>
      </View>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.navigate("Checkout")}
      >
        <Ionicons name="card-outline" color="#fff" size={18} />
        <Text style={styles.btnText}>Checkout</Text>
      </TouchableOpacity>
    </View>
  );
}

const Row = ({ label, value }) => (
  <View style={styles.row}>
    <Text>{label}</Text>
    <Text>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  summary: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
  },

  title: { fontSize: 16, fontWeight: "700", marginBottom: 10 },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  divider: { height: 1, backgroundColor: "#eee", marginVertical: 10 },

  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  total: { fontSize: 15, fontWeight: "700" },

  totalValue: { color: "#2E7D32", fontWeight: "700" },

  btn: {
    marginTop: 14,
    backgroundColor: "#2E7D32",
    padding: 12,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
  },

  btnText: { color: "#fff", marginLeft: 6 },
});
