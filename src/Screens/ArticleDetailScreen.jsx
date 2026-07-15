import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";

export default function ArticleDetailScreen({ navigation, route }) {
  const { articleId } = route.params;

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getArticle();
  }, []);

  const getArticle = async () => {
    try {
      const res = await axios.get(
        `http://10.0.2.2:8080/api/user/articles/${articleId}`,
      );

      setArticle(res.data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#2E7D32" />
      </View>
    );
  }

  if (!article) {
    return (
      <View style={styles.loading}>
        <Text>Không tìm thấy bài viết.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#222" />
          </Pressable>
        </View>

        <Image
          source={{
            uri: article.thumbnail?.startsWith("data:image")
              ? article.thumbnail
              : `data:image/jpeg;base64,${article.thumbnail}`,
          }}
          style={styles.image}
        />

        <View style={styles.content}>
          <Text style={styles.title}>{article.title}</Text>

          <View style={styles.infoRow}>
            <Ionicons name="person-outline" size={16} color="#666" />
            <Text style={styles.infoText}>{article.authorName}</Text>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="calendar-outline" size={16} color="#666" />
            <Text style={styles.infoText}>
              {new Date(article.createdAt).toLocaleDateString("vi-VN")}
            </Text>
          </View>

          {article.excerpt ? (
            <Text style={styles.excerpt}>{article.excerpt}</Text>
          ) : null}

          <Text style={styles.contentText}>{article.content}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  header: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  image: {
    width: "100%",
    height: 240,
    resizeMode: "cover",
  },

  content: {
    padding: 20,
    backgroundColor: "#fff",
    marginTop: -20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#222",
    lineHeight: 34,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },

  infoText: {
    marginLeft: 8,
    color: "#666",
    fontSize: 14,
  },

  excerpt: {
    marginTop: 18,
    fontSize: 16,
    lineHeight: 26,
    color: "#2E7D32",
    fontStyle: "italic",
  },

  contentText: {
    marginTop: 20,
    fontSize: 16,
    lineHeight: 30,
    color: "#333",
  },
});
