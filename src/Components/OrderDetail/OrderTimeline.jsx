import React from "react";
import { View, Text, StyleSheet } from "react-native";

const Step = ({ title, active }) => (
  <View style={styles.step}>
    <View style={[styles.dot, active && styles.dotActive]} />
    <Text style={[styles.text, active && styles.textActive]}>{title}</Text>
  </View>
);

export default function OrderTimeline({ status }) {
  const s = Number(status);

  const steps = [
    { label: "Pending", level: 0 },
    { label: "Confirmed", level: 1 },
    { label: "Preparing", level: 2 },
    { label: "Shipping", level: 3 },
    { label: "Delivered", level: 4 },
  ];

  return (
    <View style={styles.row}>
      {steps.map((step) => (
        <Step key={step.label} title={step.label} active={s >= step.level} />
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
