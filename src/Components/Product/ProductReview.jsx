import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const DEFAULT_AVATAR = "https://i.pravatar.cc/100";

export default function ProductReview({ reviews = [] }) {
  const getImageSource = (img) => {
    if (!img) return null;

    if (img.startsWith("data:image")) {
      return { uri: img };
    }

    if (img.startsWith("/9j") || img.startsWith("iVBOR")) {
      return { uri: `data:image/jpeg;base64,${img}` };
    }

    return { uri: img };
  };

  const getAvatarSource = (avatar) => {
    if (!avatar) return { uri: DEFAULT_AVATAR };

    if (avatar.startsWith("data:image")) return { uri: avatar };
    if (avatar.startsWith("/9j") || avatar.startsWith("iVBOR")) {
      return { uri: `data:image/jpeg;base64,${avatar}` };
    }

    return { uri: avatar };
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reviews</Text>

      {reviews.map((r, index) => {
        const reviewImage = r.images ? getImageSource(r.images) : null;

        return (
          <View key={index} style={styles.card}>
            {/* AVATAR */}
            <Image source={getAvatarSource(r.avatar)} style={styles.avatar} />

            {/* CONTENT */}
            <View style={{ flex: 1 }}>
              <View style={styles.row}>
                <Text style={styles.name}>
                  {r.userName || r.name || "User"}
                </Text>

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

              {/* COMMENT */}
              <Text style={styles.comment}>{r.comment || r.title}</Text>

              {/* REVIEW IMAGES */}
              {r.images &&
                (Array.isArray(r.images) ? (
                  <View style={styles.imageContainer}>
                    {r.images.map((img, index) => (
                      <Image
                        key={index}
                        source={getImageSource(img)}
                        style={styles.reviewImage}
                      />
                    ))}
                  </View>
                ) : (
                  <Image
                    source={getImageSource(r.images)}
                    style={styles.reviewImage}
                  />
                ))}
            </View>
          </View>
        );
      })}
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
    elevation: 2,
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginRight: 10,
    backgroundColor: "#eee",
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

  reviewImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
    marginTop: 8,
  },
  imageContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 8,
  },

  reviewImage: {
    width: 90,
    height: 90,
    borderRadius: 10,
    marginRight: 8,
    marginBottom: 8,
  },
});
