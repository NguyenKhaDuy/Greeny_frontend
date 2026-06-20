import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import StatusBadge from "./StatusBadge";

export default function OrderCard({ item, navigation }) {
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate("OrderDetail", { order: item })}
      style={styles.card}
    >
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {item.name}
        </Text>

        <Text style={styles.date}>{item.date}</Text>

        <View style={styles.row}>
          <Text style={styles.total}>${item.total.toFixed(2)}</Text>
          <StatusBadge status={item.status} />
        </View>
      </View>

      <Ionicons name="chevron-forward" size={20} color="#999" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
    alignItems: "center",
    elevation: 2,
  },

  image: {
    width: 65,
    height: 65,
    borderRadius: 14,
  },

  info: {
    flex: 1,
    marginLeft: 12,
  },

  name: {
    fontSize: 14,
    fontWeight: "700",
    color: "#222",
  },

  date: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    alignItems: "center",
  },

  total: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2E7D32",
  },
});
