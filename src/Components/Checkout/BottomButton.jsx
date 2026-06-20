import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";

export default function BottomButton() {
  return (
    <View style={styles.bottom}>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.text}>Place Order</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  bottom: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#2E7D32",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  text: {
    color: "#fff",
    fontWeight: "800",
  },
});
