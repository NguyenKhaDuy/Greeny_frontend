import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function NotificationCard({ item, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.card, !item.read && styles.unreadCard]}
    >
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={{ flex: 1 }}>
        <View style={styles.row}>
          <Text style={styles.title}>{item.title}</Text>

          {!item.read && <View style={styles.dot} />}
        </View>

        <Text style={styles.message} numberOfLines={2}>
          {item.message}
        </Text>

        <Text style={styles.time}>{item.time}</Text>
      </View>

      <Ionicons name="chevron-forward" size={18} color="#999" />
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
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },

  unreadCard: {
    borderLeftWidth: 4,
    borderLeftColor: "#2E7D32",
    backgroundColor: "#F1FAF3",
  },

  image: {
    width: 48,
    height: 48,
    borderRadius: 12,
    marginRight: 12,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  title: {
    fontSize: 14,
    fontWeight: "700",
    color: "#222",
    flex: 1,
  },

  message: {
    fontSize: 13,
    color: "#666",
    marginTop: 4,
  },

  time: {
    fontSize: 11,
    color: "#999",
    marginTop: 6,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#2E7D32",
    marginLeft: 8,
  },
});
