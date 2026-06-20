import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function HomeHeader() {
  const navigation = useNavigation();

  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.hello}>Hello 👋</Text>
        <Text style={styles.title}>Welcome Back</Text>
      </View>

      <View style={styles.rightBox}>
        {/* NOTIFICATION */}
        <TouchableOpacity
          style={styles.notiWrap}
          onPress={() => navigation.navigate("Notification")}
        >
          <Ionicons name="notifications-outline" size={22} color="#2E7D32" />

          <View style={styles.badge}>
            <Text style={styles.badgeText}>3</Text>
          </View>
        </TouchableOpacity>

        {/* AVATAR */}
        <View style={styles.avatar}>
          <Ionicons name="person" size={20} color="#2E7D32" />
        </View>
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
