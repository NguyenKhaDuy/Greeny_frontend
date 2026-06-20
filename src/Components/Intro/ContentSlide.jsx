import React from "react";
import { View, Text, Image, StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export default function ContentSlide({ item }) {
  return (
    <View style={styles.contentSection}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.card}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.text}>{item.text}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contentSection: {
    alignItems: "center",
    width: "100%",
  },

  image: {
    width: width * 0.7,
    height: width * 0.7,
    resizeMode: "contain",
    marginBottom: 25,
  },

  card: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.88)",
    padding: 22,
    borderRadius: 22,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
  },

  text: {
    marginTop: 10,
    fontSize: 15,
    color: "#555",
    textAlign: "center",
    lineHeight: 22,
  },
});
