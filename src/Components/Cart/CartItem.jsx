import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const formatVND = (value) => {
  const safe = Number(value) || 0;

  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(safe);
};

export default function CartItem({
  item,
  onToggle,
  onIncrease,
  onDecrease,
  onDelete,
}) {
  const isChecked = !!item.checked;

  const qty = Number(item.qty) || 0;

  const imageUri =
    item.image && item.image.trim()
      ? item.image
      : "https://images.unsplash.com/photo-1547516508-8c7c0c1b8b8c?w=500";

  return (
    <View style={styles.card}>
      {/* CHECKBOX */}
      <TouchableOpacity onPress={onToggle}>
        <Ionicons
          name={isChecked ? "checkbox" : "square-outline"}
          size={22}
          color="#2E7D32"
        />
      </TouchableOpacity>

      {/* IMAGE */}
      <Image source={{ uri: imageUri }} style={styles.image} />

      {/* INFO */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {item.name}
        </Text>

        <Text style={styles.price}>{formatVND(item.price)}</Text>

        {/* QTY CONTROL */}
        <View style={styles.qtyRow}>
          <TouchableOpacity
            onPress={onDecrease}
            disabled={qty <= 1}
            style={{ opacity: qty <= 1 ? 0.3 : 1 }}
          >
            <Ionicons name="remove-circle-outline" size={22} color="#2E7D32" />
          </TouchableOpacity>

          <Text style={styles.qty}>{qty}</Text>

          <TouchableOpacity onPress={onIncrease}>
            <Ionicons name="add-circle-outline" size={22} color="#2E7D32" />
          </TouchableOpacity>
        </View>
      </View>

      {/* DELETE */}
      <TouchableOpacity onPress={onDelete}>
        <Ionicons name="trash-outline" size={20} color="#E53935" />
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

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginLeft: 10,
    backgroundColor: "#EEE",
  },

  info: {
    flex: 1,
    marginLeft: 12,
  },

  name: {
    fontSize: 13,
    fontWeight: "600",
    color: "#222",
  },

  price: {
    color: "#2E7D32",
    marginTop: 4,
    fontWeight: "700",
    fontSize: 13,
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  qty: {
    marginHorizontal: 10,
    fontWeight: "700",
    fontSize: 13,
  },
});
