import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function NotificationDetailScreen({ navigation, route }) {
  const { item } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.iconBtn}
        >
          <Ionicons name="chevron-back" size={24} color="#333" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Notification</Text>

        <View style={{ width: 40 }} />
      </View>

      {/* CONTENT */}
      <View style={styles.content}>
        {/* CARD */}
        <View style={styles.card}>
          <View style={styles.topRow}>
            <Text style={styles.title}>{item.title}</Text>

            {!item.read && <View style={styles.badge} />}
          </View>

          <Text style={styles.time}>{item.time}</Text>

          <View style={styles.divider} />

          <Text style={styles.message}>{item.message}</Text>

          {/* TYPE BADGE */}
          <View style={styles.typeWrap}>
            <Text style={styles.typeText}>
              {item.type?.toUpperCase() || "INFO"}
            </Text>
          </View>
        </View>

        {/* ACTION CARD */}
        <View style={styles.actionCard}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color="#2E7D32"
          />
          <Text style={styles.actionText}>
            This notification is related to your recent activity.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7FB",
  },

  /* HEADER */
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#222",
  },

  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },

  /* CONTENT */
  content: {
    padding: 16,
  },

  /* MAIN CARD */
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 16,
    fontWeight: "800",
    color: "#222",
    flex: 1,
  },

  badge: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#2E7D32",
    marginLeft: 10,
  },

  time: {
    fontSize: 12,
    color: "#888",
    marginTop: 6,
  },

  divider: {
    height: 1,
    backgroundColor: "#EEE",
    marginVertical: 12,
  },

  message: {
    fontSize: 14,
    color: "#444",
    lineHeight: 20,
  },

  typeWrap: {
    marginTop: 14,
    alignSelf: "flex-start",
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  typeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#2E7D32",
  },

  /* INFO CARD */
  actionCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginTop: 16,
    padding: 14,
    borderRadius: 16,
    alignItems: "center",
    gap: 10,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },

  actionText: {
    fontSize: 13,
    color: "#555",
    flex: 1,
  },
});