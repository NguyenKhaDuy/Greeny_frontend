import React from "react";
import { Pressable, Text, StyleSheet, View, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CategoryCard({ image, title, onPress, icon }) {
  const imageSource =
    image && image.length > 0
      ? {
          uri: image.startsWith("data:image")
            ? image
            : `data:image/jpeg;base64,${image}`,
        }
      : null;

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={onPress}
    >
      <View style={styles.iconContainer}>
        {imageSource ? (
          <Image source={imageSource} style={styles.image} />
        ) : (
          <Ionicons name={icon || "image-outline"} size={28} color="#2E7D32" />
        )}
      </View>

      <Text style={styles.title} numberOfLines={2}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 95,
    height: 115,
    backgroundColor: "#fff",
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 6,
    marginVertical: 8,

    elevation: 4,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },

  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },

  iconContainer: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#E8F5E9",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  image: {
    width: 42,
    height: 42,
    borderRadius: 21,
    resizeMode: "cover",
  },

  title: {
    marginTop: 10,
    fontSize: 13,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
    paddingHorizontal: 6,
  },
});
