import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CartHeader({ cart, navigation }) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.title}>My Cart</Text>

        <Text style={styles.subTitle}>
          {cart.filter((i) => i.checked).length}/{cart.length} selected •{" "}
          {cart.length} items
        </Text>
      </View>

      <TouchableOpacity
        style={styles.iconBtn}
        onPress={() => navigation.navigate("Order")}
      >
        <Ionicons name="receipt-outline" size={22} color="#2E7D32" />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{cart.length}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  title: { fontSize: 20, fontWeight: "700" },
  subTitle: { fontSize: 12, color: "#777" },

  iconBtn: {
    width: 44,
    height: 44,
    backgroundColor: "#fff",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#FF9800",
    borderRadius: 10,
    paddingHorizontal: 5,
  },

  badgeText: { color: "#fff", fontSize: 10 },
});
