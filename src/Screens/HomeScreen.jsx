import React, { useEffect, useState } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  ActivityIndicator,
  Image,
  Pressable,
} from "react-native";
import axios from "axios";
import { Ionicons } from "@expo/vector-icons";

import HomeHeader from "../Components/Home/HomeHeader";
import CategoryCard from "../Components/Home/CategoryCard";

export default function HomeScreen({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const [categoryRes, productRes, articleRes] = await Promise.all([
        axios.get("http://10.0.2.2:8080/api/category"),
        axios.get("http://10.0.2.2:8080/api/shop/plants", {
          params: {
            sort: "newest",
            page: 0,
          },
        }),
        axios.get("http://10.0.2.2:8080/api/user/articles"),
      ]);

      setCategories(categoryRes.data.data || categoryRes.data);

      const items = productRes.data.items || [];
      setProducts(items.slice(0, 4));

      setArticles(articleRes.data.slice(0, 4));
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <HomeHeader />

        {/* Banner */}
        <View style={styles.banner}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=1200",
            }}
            style={styles.bannerImage}
          />

          <View style={styles.overlay} />

          <View style={styles.bannerContent}>
            <Text style={styles.bannerSubTitle}>WELCOME TO GREENY</Text>

            <Text style={styles.bannerTitle}>
              Bring Nature{"\n"}Into Your Home
            </Text>

            <Text style={styles.bannerDesc}>
              Discover beautiful indoor plants and make your living space
              greener.
            </Text>

            <Pressable
              style={styles.shopBtn}
              onPress={() => navigation.navigate("Product")}
            >
              <Text style={styles.shopText}>Explore Now</Text>

              <Ionicons
                name="arrow-forward"
                size={18}
                color="#2E7D32"
                style={{ marginLeft: 6 }}
              />
            </Pressable>
          </View>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>

          {loading ? (
            <ActivityIndicator size="large" color="#2E7D32" />
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryContainer}
            >
              {categories.map((item) => (
                <CategoryCard
                  key={item.caId}
                  title={item.title}
                  image={item.imageUrl}
                  onPress={() =>
                    navigation.navigate("Product", {
                      categoryId: item.caId,
                    })
                  }
                />
              ))}
            </ScrollView>
          )}
        </View>

        {/* New Products */}

        <View style={styles.normalSection}>
          <View style={styles.row}>
            <Text style={styles.sectionTitle2}>Newest Plants</Text>

            <Pressable onPress={() => navigation.navigate("Product")}>
              <Text style={styles.more}>See All</Text>
            </Pressable>
          </View>

          {loading ? (
            <ActivityIndicator color="#2E7D32" />
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {products.map((item) => (
                <Pressable
                  key={item.plantId}
                  style={styles.productCard}
                  onPress={() =>
                    navigation.navigate("ProductDetail", {
                      plantId: item.plantId,
                    })
                  }
                >
                  <View style={styles.productImage}>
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
                      <Ionicons name="leaf-outline" size={40} color="#2E7D32" />
                    )}
                  </View>

                  <Text numberOfLines={2} style={styles.productName}>
                    {item.title}
                  </Text>

                  <Text style={styles.productPrice}>
                    {item.minPrice.toLocaleString("vi-VN")}đ
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          )}
        </View>

        <View style={styles.normalSection}>
          <Text style={styles.sectionTitle2}>Why Choose Greeny?</Text>

          <View style={styles.featureContainer}>
            <View style={styles.featureItem}>
              <Ionicons name="leaf-outline" size={28} color="#2E7D32" />
              <Text style={styles.featureTitle}>Eco Friendly</Text>
              <Text style={styles.featureText}>
                Sustainable plants and products.
              </Text>
            </View>

            <View style={styles.featureItem}>
              <Ionicons name="water-outline" size={28} color="#2E7D32" />
              <Text style={styles.featureTitle}>Easy Care</Text>
              <Text style={styles.featureText}>Perfect for beginners.</Text>
            </View>

            <View style={styles.featureItem}>
              <Ionicons
                name="shield-checkmark-outline"
                size={28}
                color="#2E7D32"
              />
              <Text style={styles.featureTitle}>Quality</Text>
              <Text style={styles.featureText}>
                Healthy plants with warranty.
              </Text>
            </View>
          </View>
        </View>

        {/* bài viết */}
        <View style={styles.normalSection}>
          <View style={styles.row}>
            <Text style={styles.sectionTitle2}>Plant Care Articles</Text>

            <Pressable onPress={() => navigation.navigate("Article")}>
              <Text style={styles.more}>See All</Text>
            </Pressable>
          </View>

          {loading ? (
            <ActivityIndicator color="#2E7D32" />
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {articles.map((item) => (
                <Pressable
                  key={item.plantCareArticlesId}
                  style={styles.articleCard}
                  onPress={() =>
                    navigation.navigate("ArticleDetail", {
                      articleId: item.plantCareArticlesId,
                    })
                  }
                >
                  <Image
                    source={{
                      uri: item.thumbnail.startsWith("data:image")
                        ? item.thumbnail
                        : `data:image/jpeg;base64,${item.thumbnail}`,
                    }}
                    style={styles.articleImage}
                  />

                  <View style={{ padding: 12 }}>
                    <Text numberOfLines={2} style={styles.articleTitle}>
                      {item.title}
                    </Text>

                    <Text numberOfLines={2} style={styles.articleExcerpt}>
                      {item.excerpt}
                    </Text>

                    <Text style={styles.articleAuthor}>{item.authorName}</Text>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const Section = ({ title, children }) => (
  <View style={styles.normalSection}>
    <Text style={styles.sectionTitle2}>{title}</Text>
    {children}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7F4",
  },

  content: {
    paddingTop: 50,
    paddingHorizontal: 18,
    paddingBottom: 120,
  },

  banner: {
    marginTop: 20,
    height: 250,
    borderRadius: 24,
    overflow: "hidden",
    position: "relative",
  },

  bannerImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.28)",
  },

  bannerContent: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 24,
    paddingBottom: 10,
    paddingTop: 20,
  },

  bannerSubTitle: {
    color: "#fff",
    fontSize: 12,
    letterSpacing: 2,
    fontWeight: "600",
    marginBottom: 5,
  },

  bannerTitle: {
    color: "#fff",
    fontSize: 27,
    fontWeight: "800",
    lineHeight: 38,
    marginBottom: 5,
  },

  bannerDesc: {
    color: "#F5F5F5",
    fontSize: 14,
    lineHeight: 22,
    width: "78%",
  },

  shopBtn: {
    marginTop: 15,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 30,
    marginBottom: 12,
  },

  shopText: {
    color: "#2E7D32",
    fontWeight: "700",
    fontSize: 15,
  },

  // Categories
  section: {
    marginTop: 28,
    marginHorizontal: -18,
  },

  normalSection: {
    marginTop: 28,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
    paddingHorizontal: 18,
  },

  sectionTitle2: {
    fontSize: 20,
    fontWeight: "700",
    color: "#222",
  },

  categoryContainer: {
    paddingHorizontal: 18,
    paddingRight: 30,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  more: {
    color: "#2E7D32",
    fontWeight: "600",
  },

  productCard: {
    width: 160,
    backgroundColor: "#fff",
    borderRadius: 20,
    marginRight: 15,
    overflow: "hidden",
    elevation: 4,
  },

  productImage: {
    width: "100%",
    height: 140,
  },

  productName: {
    fontWeight: "700",
    paddingHorizontal: 10,
    marginTop: 10,
    fontSize: 15,
  },

  productPrice: {
    paddingHorizontal: 10,
    marginTop: 8,
    marginBottom: 12,
    color: "#2E7D32",
    fontWeight: "bold",
    fontSize: 16,
  },

  productImage: {
    width: "100%",
    height: 140,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  featureContainer: {
    marginTop: 8,
  },

  featureItem: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    alignItems: "center",
    elevation: 3,

    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },

  featureTitle: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },

  featureText: {
    marginTop: 6,
    fontSize: 13,
    color: "#666",
    textAlign: "center",
  },

  articleCard: {
    width: 250,
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    marginRight: 15,
    elevation: 4,
  },

  articleImage: {
    width: "100%",
    height: 150,
    resizeMode: "cover",
  },

  articleTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#222",
  },

  articleExcerpt: {
    marginTop: 6,
    fontSize: 13,
    color: "#666",
    lineHeight: 18,
  },

  articleAuthor: {
    marginTop: 10,
    color: "#2E7D32",
    fontWeight: "600",
  },
});
