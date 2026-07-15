import React, { useEffect, useState, useCallback } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

export default function HomeHeader() {
  const navigation = useNavigation();
  const [user, setUser] = useState(null);
  const [count, setCount] = useState(0);

  const fetchNotifications = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      const res = await axios.get(
        "http://10.0.2.2:8080/api/user/notifications/unread-count",
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        },
      );

      setCount(res.data?.unreadCount ?? 0);
    } catch (err) {
      console.log(
        "GET NOTIFICATIONS ERROR:",
        err?.response?.data || err.message,
      );
      setCount(0);
    }
  };

  // Khi quay lại Home cũng refresh
  useFocusEffect(
    useCallback(() => {
      fetchNotifications();
    }, []),
  );

  useEffect(() => {
    const loadUser = async () => {
      try {
        const userData = await AsyncStorage.getItem("user");
        if (userData) {
          setUser(JSON.parse(userData));
        }
      } catch (e) {
        console.log(e);
      }
    };

    loadUser();
  }, []);

  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.hello}>Hello, {user?.fullName || "there"}!</Text>
        <Text style={styles.title}>Welcome Back</Text>
      </View>

      <View style={styles.rightBox}>
        <TouchableOpacity
          style={styles.notiWrap}
          onPress={() => navigation.navigate("Notification")}
        >
          <Ionicons name="notifications-outline" size={22} color="#2E7D32" />

          {count > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{count > 99 ? "99+" : count}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  hello: { fontSize: 14, color: "#777" },
  title: { fontSize: 22, fontWeight: "700" },

  rightBox: { flexDirection: "row", alignItems: "center", gap: 12 },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
  },

  notiWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    elevation: 3,
  },

  badge: {
    position: "absolute",
    top: -3,
    right: -3,
    backgroundColor: "#E53935",
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
  },

  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
});
