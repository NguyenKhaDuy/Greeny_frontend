import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CartHeader({ cart, navigation, onClearAll }) {
  const selectedCount = cart.filter((i) => i.checked).length;

  return (
    <View style={styles.header}>
      {/* LEFT */}
      <View>
        <Text style={styles.title}>My Cart</Text>

        <Text style={styles.subTitle}>
          {selectedCount}/{cart.length} selected • {cart.length} items
        </Text>
      </View>

      {/* RIGHT ACTIONS */}
      <View style={styles.actions}>
        {/* CLEAR ALL BUTTON (ROUND) */}
        <TouchableOpacity
          onPress={onClearAll}
          activeOpacity={0.7}
          style={styles.clearBtn}
        >
          <Ionicons name="trash-outline" size={16} color="#E53935" />
          <Text style={styles.clearText}>Clear all</Text>
        </TouchableOpacity>

        {/* ORDER BUTTON */}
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
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
  },

  subTitle: {
    fontSize: 12,
    color: "#777",
    marginTop: 2,
  },

  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  clearBtn: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#FFEBEE",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,

    borderWidth: 1,
    borderColor: "#FFCDD2",

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  clearText: {
    marginLeft: 6,
    color: "#E53935",
    fontSize: 12,
    fontWeight: "700",
  },

  // 🧾 ORDER ICON
  iconBtn: {
    width: 44,
    height: 44,
    backgroundColor: "#fff",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#FF9800",
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },

  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "600",
  },
});
