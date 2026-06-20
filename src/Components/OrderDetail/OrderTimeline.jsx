import React from "react";
import { View, Text, StyleSheet } from "react-native";

const Step = ({ title, active }) => (
  <View style={styles.step}>
    <View style={[styles.dot, active && styles.dotActive]} />
    <Text style={[styles.text, active && styles.textActive]}>{title}</Text>
  </View>
);

export default function OrderTimeline({ status }) {
  const steps = ["Processing", "Shipping", "Completed"];

  const getActive = (step) => {
    if (status === "shipping" && step !== "Completed") return true;
    if (status === "completed") return true;
    if (status === "processing" && step === "Processing") return true;
    return false;
  };

  return (
    <View style={styles.row}>
      {steps.map((s) => (
        <Step key={s} title={s} active={getActive(s)} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  step: {
    alignItems: "center",
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#ccc",
    marginBottom: 6,
  },

  dotActive: {
    backgroundColor: "#2E7D32",
  },

  text: {
    fontSize: 12,
    color: "#aaa",
  },

  textActive: {
    color: "#2E7D32",
    fontWeight: "600",
  },
});
