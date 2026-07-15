import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
  ActivityIndicator,
} from "react-native";
import axios from "axios";
import { Ionicons } from "@expo/vector-icons";

export default function ArticleScreen({ navigation }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getArticles();
  }, []);

  const getArticles = async () => {
    try {
      const res = await axios.get("http://10.0.2.2:8080/api/user/articles");

      setArticles(res.data);
    } catch (error) {
      console.log("Article error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#222" />
        </Pressable>

        <Text style={styles.headerTitle}>Plant Care Articles</Text>

        <View style={{ width: 26 }} />
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#2E7D32"
          style={{ marginTop: 50 }}
        />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            padding: 18,
            paddingBottom: 100,
          }}
        >
          {articles.map((item) => (
            <Pressable
              key={item.plantCareArticlesId}
              style={styles.card}
              onPress={() =>
                navigation.navigate("ArticleDetail", {
                  articleId: item.plantCareArticlesId,
                })
              }
            >
              <Image
                source={{
                  uri: item.thumbnail?.startsWith("data:image")
                    ? item.thumbnail
                    : `data:image/jpeg;base64,${item.thumbnail}`,
                }}
                style={styles.image}
              />

              <View style={styles.content}>
                <Text style={styles.title} numberOfLines={2}>
                  {item.title}
                </Text>

                <Text style={styles.excerpt} numberOfLines={3}>
                  {item.excerpt}
                </Text>

                <View style={styles.authorBox}>
                  <Ionicons name="person-outline" size={15} color="#2E7D32" />

                  <Text style={styles.author}>{item.authorName}</Text>
                </View>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7F4",
  },

  header: {
    height: 90,
    paddingTop: 45,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#222",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 18,
    elevation: 4,
  },

  image: {
    width: "100%",
    height: 190,
    resizeMode: "cover",
  },

  content: {
    padding: 15,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
  },

  excerpt: {
    marginTop: 8,
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },

  authorBox: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },

  author: {
    marginLeft: 5,
    color: "#2E7D32",
    fontWeight: "600",
  },
});
