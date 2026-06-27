import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

const tabs = [
  "All",
  "Processing",
  "Shipping",
  "Completed",
  "Canceled",
  "Returned",
];

export default function OrderTabs({ activeTab, setActiveTab }) {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabRow}
      >
        {tabs.map((t) => (
          <TouchableOpacity
            key={t}
            onPress={() => setActiveTab(t)}
            style={[styles.tab, activeTab === t && styles.active]}
            activeOpacity={0.8}
          >
            <Text style={[styles.text, activeTab === t && styles.textActive]}>
              {t}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },

  tabRow: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: "#F1F3F4",

    // shadow nhẹ cho đẹp
    elevation: 1,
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