import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function ProfileHeader({ user }) {
  const avatarSource = user?.avatar
    ? {
        uri: user.avatar.startsWith("data:image")
          ? user.avatar
          : `data:image/jpeg;base64,${user.avatar}`,
      }
    : {
        uri: "https://i.pravatar.cc/150?img=12",
      };

  return (
    <LinearGradient colors={["#1B5E20", "#43A047"]} style={styles.header}>
      <View style={styles.avatarWrapper}>
        <Image source={avatarSource} style={styles.avatar} />
      </View>

      <Text style={styles.name}>{user?.fullName || user?.title || "User"}</Text>

      <Text style={styles.email}>{user?.email || "no-email@domain.com"}</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    alignItems: "center",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  avatarWrapper: {
    padding: 4,
    borderRadius: 60,
    backgroundColor: "rgba(255,255,255,0.2)",
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#eee",
  },

  name: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginTop: 10,
  },

  email: {
    color: "#e0e0e0",
    fontSize: 13,
    marginTop: 4,
  },
});
