import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function PaymentMethod({ payments, selected, setSelected }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Payment Method</Text>

      {payments.map((p) => (
        <TouchableOpacity
          key={p.id}
          onPress={() => setSelected(p.id)}
          style={[styles.item, selected === p.id && styles.active]}
        >
          <Ionicons
            name={p.icon}
            size={20}
            color={selected === p.id ? "#fff" : "#2E7D32"}
          />

          <Text style={[styles.text, selected === p.id && { color: "#fff" }]}>
            {p.title}
          </Text>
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
    gap: 10,
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#F7F9F8",
    marginBottom: 10,
    alignItems: "center",
  },
  active: { backgroundColor: "#2E7D32" },
  text: { fontWeight: "600", color: "#2E7D32" },
});
