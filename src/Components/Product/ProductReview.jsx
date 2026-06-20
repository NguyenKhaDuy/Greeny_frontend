import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProductReview({ reviews = [] }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reviews</Text>

      {reviews.map((r, index) => (
        <View key={index} style={styles.card}>
          {/* avatar */}
          <Image source={{ uri: r.avatar }} style={styles.avatar} />

          {/* content */}
          <View style={{ flex: 1 }}>
            <View style={styles.row}>
              <Text style={styles.name}>{r.name}</Text>

              <View style={styles.starRow}>
                {[...Array(5)].map((_, i) => (
                  <Ionicons
                    key={i}
                    name="star"
                    size={12}
                    color={i < r.rating ? "#F4B400" : "#E0E0E0"}
                  />
                ))}
              </View>
            </View>

            <Text style={styles.comment}>{r.comment}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },

  title: {
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 12,
    color: "#222",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 14,
    marginBottom: 10,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  name: {
    fontSize: 13,
    fontWeight: "700",
  },

  starRow: {
    flexDirection: "row",
    gap: 2,
  },

  comment: {
    marginTop: 4,
    fontSize: 12,
    color: "#666",
    lineHeight: 18,
  },
});
