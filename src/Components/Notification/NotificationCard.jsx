import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const formatTime = (date) => {
  if (!date) return "";

  return new Date(date).toLocaleString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getIcon = (type) => {
  switch (type) {
    case 0:
      return "notifications";
    case 1:
      return "cube";
    case 2:
      return "cart";
    case 3:
      return "checkmark-circle";
    default:
      return "notifications";
  }
};

export default function NotificationCard({ item, onPress }) {
  const isUnread = item.read === false;

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.card, isUnread && styles.unreadCard]}
    >
      <View style={styles.iconContainer}>
        <Ionicons name={getIcon(item.type)} size={26} color="#2E7D32" />
      </View>

      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={[styles.title, !isUnread && styles.readTitle]}>
            {item.title}
          </Text>

          {isUnread && <View style={styles.dot} />}
        </View>

        <Text
          numberOfLines={2}
          style={[styles.message, !isUnread && styles.readMessage]}
        >
          {item.message}
        </Text>

        <Text style={styles.time}>{formatTime(item.date)}</Text>
      </View>

      <Ionicons name="chevron-forward" size={18} color="#999" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 16,
    marginBottom: 12,
    alignItems: "center",
    elevation: 2,
  },

  unreadCard: {
    borderLeftWidth: 4,
    borderLeftColor: "#2E7D32",
    backgroundColor: "#F1FAF3",
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  content: {
    flex: 1,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  title: {
    flex: 1,
    fontSize: 15,
    fontWeight: "700",
    color: "#222",
  },

  readTitle: {
    fontWeight: "500",
    color: "#666",
  },

  message: {
    fontSize: 13,
    color: "#555",
    marginTop: 4,
    lineHeight: 18,
  },

  readMessage: {
    color: "#888",
  },

  time: {
    fontSize: 12,
    color: "#999",
    marginTop: 8,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#2E7D32",
    marginLeft: 8,
  },
});
