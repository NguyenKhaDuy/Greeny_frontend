import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LogoutButton() {
  return (
    <Pressable style={styles.btn}>
      <Ionicons name="log-out-outline" size={20} color="#fff" />
      <Text style={styles.text}>Logout</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    margin: 16,
    backgroundColor: "#D32F2F",
    padding: 14,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  text: {
    color: "#fff",
    fontWeight: "700",
    marginLeft: 8,
  },
});
