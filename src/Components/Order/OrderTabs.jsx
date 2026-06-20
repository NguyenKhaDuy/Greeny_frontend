import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const tabs = ["All", "Processing", "Shipping", "Completed"];

export default function OrderTabs({ activeTab, setActiveTab }) {
  return (
    <View style={styles.tabRow}>
      {tabs.map((t) => (
        <TouchableOpacity
          key={t}
          onPress={() => setActiveTab(t)}
          style={[styles.tab, activeTab === t && styles.active]}
        >
          <Text style={[styles.text, activeTab === t && styles.textActive]}>
            {t}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tabRow: {
    flexDirection: "row",
    paddingHorizontal: 12,
    marginBottom: 10,
  },

  tab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: "#fff",
  },

  active: {
    backgroundColor: "#2E7D32",
  },

  text: {
    fontSize: 12,
    color: "#555",
    fontWeight: "600",
  },

  textActive: {
    color: "#fff",
  },
});
