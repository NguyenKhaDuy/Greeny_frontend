import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ChatBubble({ item }) {
  const isUser = item.role === "user";

  return (
    <View style={[styles.row, isUser ? styles.right : styles.left]}>
      <View style={[styles.bubble, isUser ? styles.user : styles.ai]}>
        <Text style={isUser ? styles.userText : styles.aiText}>
          {item.text}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    marginBottom: 12,
    flexDirection: "row",
  },

  left: { justifyContent: "flex-start" },
  right: { justifyContent: "flex-end" },

  bubble: {
    maxWidth: "78%",
    padding: 12,
    borderRadius: 18,
    elevation: 2,
  },

  user: {
    backgroundColor: "#2E7D32",
    borderTopRightRadius: 4,
  },

  ai: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 4,
  },

  userText: {
    color: "#fff",
  },

  aiText: {
    color: "#222",
  },
});
