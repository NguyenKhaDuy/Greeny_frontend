import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CouponList({ coupons, selected, setSelected }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Coupons</Text>

      {coupons.map((c) => (
        <TouchableOpacity
          key={c.id}
          onPress={() => setSelected(c.id)}
          style={[styles.item, selected === c.id && styles.active]}
        >
          <View>
            <Text style={styles.code}>{c.title}</Text>
            <Text style={styles.desc}>{c.desc}</Text>
          </View>

          {selected === c.id && (
            <Ionicons name="checkmark-circle" size={20} color="#2E7D32" />
          )}
        </TouchableOpacity>
      ))}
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
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "#F7F9F8",
    borderRadius: 12,
    marginBottom: 10,
  },
  active: {
    borderWidth: 1,
    borderColor: "#2E7D32",
    backgroundColor: "#E8F5E9",
  },
  code: { fontWeight: "800", color: "#2E7D32" },
  desc: { fontSize: 12, color: "#666" },
});
