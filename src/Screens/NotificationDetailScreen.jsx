import React, { useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

export default function NotificationDetailScreen({ navigation, route }) {
  const { item } = route.params;

  useEffect(() => {
    if (!item.read) {
      markAsRead();
    }
  }, []);

  const markAsRead = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      await axios.patch(
        `http://10.0.2.2:8080/api/user/notifications/${item.notificationUserId}/read`,
        {},
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        },
      );
    } catch (err) {
      console.log("MARK READ ERROR:", err?.response?.data || err.message);
    }
  };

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

  const getTypeText = (type) => {
    switch (type) {
      case 0:
        return "SYSTEM";
      case 1:
        return "ORDER";
      case 2:
        return "PROMOTION";
      case 3:
        return "COMPLETED";
      default:
        return "INFO";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 0:
        return "notifications";
      case 1:
        return "cube";
      case 2:
        return "pricetag";
      case 3:
        return "checkmark-circle";
      default:
        return "information-circle";
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color="#333" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Notification</Text>

        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <Ionicons name={getTypeIcon(item.type)} size={34} color="#2E7D32" />
          </View>

          <View style={styles.topRow}>
            <Text style={styles.title}>{item.title}</Text>

            {!item.read && <View style={styles.badge} />}
          </View>

          <Text style={styles.time}>{formatTime(item.date)}</Text>

          <View style={styles.divider} />

          <Text style={styles.message}>{item.message}</Text>

          <View style={styles.typeWrap}>
            <Text style={styles.typeText}>{getTypeText(item.type)}</Text>
          </View>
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

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
  },

  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    padding: 16,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 20,
    elevation: 3,
  },

  iconCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 16,
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  title: {
    flex: 1,
    fontSize: 20,
    fontWeight: "700",
    color: "#222",
  },

  badge: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#2E7D32",
    marginLeft: 8,
  },

  time: {
    marginTop: 8,
    fontSize: 13,
    color: "#888",
  },

  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 16,
  },

  message: {
    fontSize: 16,
    lineHeight: 24,
    color: "#444",
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 8,
    color: "#222",
  },

  dataText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 22,
  },

  typeWrap: {
    marginTop: 20,
    alignSelf: "flex-start",
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  typeText: {
    color: "#2E7D32",
    fontWeight: "700",
    fontSize: 12,
  },
});
