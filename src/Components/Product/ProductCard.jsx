import React from "react";
import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProductCard({ item, onPress }) {

  return (
    <Pressable style={styles.card} onPress={onPress}>
      {/* IMAGE */}
      <View style={styles.imageContainer}>
        {item.imageUrl ? (
          <Image
            source={{
              uri: item.imageUrl.startsWith("data:image")
                ? item.imageUrl
                : `data:image/jpeg;base64,${item.imageUrl}`,
            }}
            style={styles.image}
          />
        ) : (
          <View style={styles.noImage}>
            <Ionicons name="leaf-outline" size={48} color="#2E7D32" />
            <Text style={styles.noImageText}>No Image</Text>
          </View>
        )}
      </View>

      {/* CONTENT */}
      <View style={styles.content}>
        <Text style={styles.category} numberOfLines={1}>
          {item.categoryTitle}
        </Text>

        <Text style={styles.name} numberOfLines={2}>
          {item.title}
        </Text>

        <Text numberOfLines={2} style={styles.description}>
          {item.description}
        </Text>

        {/* FOOTER */}
        <View style={styles.footer}>
          <View style={styles.priceBox}>
            <Text style={styles.price}>
              {Number(item.minPrice).toLocaleString("vi-VN")}₫
            </Text>
          </View>

          <View style={styles.stockBox}>
            <Text style={styles.stock}>
              {item.totalStock > 0
                ? `In stock ${item.totalStock}`
                : "Out of stock"}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "47%",
    marginBottom: 16,

    borderRadius: 20,
    backgroundColor: "#fff",
    overflow: "hidden",

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },

  imageContainer: {
    width: "100%",
    height: 160,
    backgroundColor: "#F7F7F7",
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  noImage: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  noImageText: {
    marginTop: 8,
    fontSize: 12,
    color: "#999",
  },

  content: {
    padding: 12,
  },

  category: {
    fontSize: 11,
    color: "#2E7D32",
    fontWeight: "600",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },

  name: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: "700",
    color: "#1C1C1C",
  },

  description: {
    marginTop: 4,
    fontSize: 12,
    color: "#777",
    lineHeight: 16,
    minHeight: 34,
  },

  footer: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  priceBox: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },

  price: {
    color: "#2E7D32",
    fontWeight: "800",
    fontSize: 14,
  },

  stockBox: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: "#F5F5F5",
  },

  stock: {
    fontSize: 11,
    color: "#666",
    fontWeight: "500",
  },
});
