import React from "react";
import { View, TextInput, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ChatInput({ input, setInput, onSend }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.box}>
        <Ionicons name="leaf-outline" size={18} color="#2E7D32" />

        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Ask Greeny AI..."
          placeholderTextColor="#999"
          style={styles.input}
        />
      </View>

      <Pressable onPress={onSend} style={styles.btn}>
        <Ionicons name="send" size={18} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute", 
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",

    padding: 10,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#eee",
    paddingBottom: 125,
  },

  box: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F5F2",
    borderRadius: 16,
    paddingHorizontal: 12,
    height: 46,
  },

  input: {
    flex: 1,
    marginLeft: 8,
  },

  btn: {
    marginLeft: 10,
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#2E7D32",
    justifyContent: "center",
    alignItems: "center",
  },
});
