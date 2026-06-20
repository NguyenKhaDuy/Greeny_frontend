import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CartItem({
  item,
  onToggle,
  onIncrease,
  onDecrease,
  onDelete,
}) {
  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={onToggle}>
        <Ionicons
          name={item.checked ? "checkbox" : "square-outline"}
          size={22}
          color="#2E7D32"
        />
      </TouchableOpacity>

      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>

        <View style={styles.qtyRow}>
          <TouchableOpacity onPress={onDecrease}>
            <Ionicons name="remove-circle-outline" size={22} />
          </TouchableOpacity>

          <Text style={styles.qty}>{item.qty}</Text>

          <TouchableOpacity onPress={onIncrease}>
            <Ionicons name="add-circle-outline" size={22} />
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity onPress={onDelete}>
        <Ionicons name="trash-outline" size={20} color="red" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    marginBottom: 12,
    borderRadius: 14,
    alignItems: "center",
  },

  image: { width: 60, height: 60, borderRadius: 12, marginLeft: 8 },

  info: { flex: 1, marginLeft: 10 },

  name: { fontSize: 13, fontWeight: "600" },

  price: { color: "#2E7D32", marginTop: 4 },

  qtyRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },

  qty: { marginHorizontal: 10, fontWeight: "600" },
});
