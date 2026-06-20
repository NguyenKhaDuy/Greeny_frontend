import React from "react";
import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function AppMessage({
  visible,
  title,
  message,
  type = "success",
  onClose,
}) {
  const icon =
    type === "success"
      ? "checkmark-circle"
      : type === "error"
        ? "close-circle"
        : "information-circle";

  const color =
    type === "success" ? "#2E7D32" : type === "error" ? "#E53935" : "#1976D2";

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Ionicons name={icon} size={70} color={color} />

          <Text style={styles.title}>{title}</Text>

          <Text style={styles.message}>{message}</Text>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: color }]}
            onPress={onClose}
          >
            <Text style={styles.buttonText}>OK</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    width: "82%",
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 25,
    alignItems: "center",
    elevation: 10,
  },

  title: {
    marginTop: 15,
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
  },

  message: {
    marginTop: 12,
    fontSize: 15,
    textAlign: "center",
    color: "#666",
    lineHeight: 22,
  },

  button: {
    marginTop: 25,
    width: "100%",
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
