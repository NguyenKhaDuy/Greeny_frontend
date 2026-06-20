import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function OrderHeader({ navigation, orderId }) {
  return (
    <View style={styles.header}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.iconBtn}
      >
        <Ionicons name="chevron-back" size={24} color="#333" />
      </TouchableOpacity>

      <View style={styles.center}>
        <Text style={styles.title}>Order Detail</Text>
        <Text style={styles.sub}>{orderId}</Text>
      </View>

      <TouchableOpacity style={styles.iconBtn}>
        <Ionicons name="ellipsis-horizontal" size={20} color="#333" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
  },

  center: {
    alignItems: "center",
  },

  title: {
    fontSize: 18,
    fontWeight: "800",
  },

  sub: {
    fontSize: 12,
    color: "#888",
  },

  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },
});
