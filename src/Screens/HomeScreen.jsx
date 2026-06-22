import React, { useEffect, useState } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  ActivityIndicator,
} from "react-native";
import axios from "axios";

import HomeHeader from "../Components/Home/HomeHeader";
import SearchBar from "../Components/Home/SearchBar";
import CategoryCard from "../Components/Home/CategoryCard";
import FeatureCard from "../Components/Home/FeatureCard";
import ListItem from "../Components/Home/ListItem";

export default function HomeScreen({ navigation }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories();
  }, []);

  const getCategories = async () => {
    try {
      const res = await axios.get("http://10.0.2.2:8080/api/category");
      setCategories(res.data.data || res.data);
    } catch (err) {
      console.log(err);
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

        <SearchBar />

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
                    navigation.navigate("Category", {
                      categoryId: item.caId,
                      title: item.title,
                    })
                  }
                />
              ))}
            </ScrollView>
          )}
        </View>

        {/* Today Insights */}
        <Section title="Today Insights">
          <FeatureCard />
        </Section>

        {/* Recommended */}
        <Section title="Recommended">
          <ListItem title="Sustainable Product" />
          <ListItem title="AI Suggestions" />
          <ListItem title="Eco Tips" />
        </Section>
      </ScrollView>
    </View>
  );
}

const Section = ({ title, children }) => (
  <View style={styles.normalSection}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7F9",
  },

  content: {
    paddingTop: 50,
    paddingHorizontal: 18,
    paddingBottom: 30,
  },

  section: {
    marginTop: 22,
    marginHorizontal: -18, // cho ScrollView ngang tràn ra
  },

  normalSection: {
    marginTop: 22,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
    marginBottom: 12,
    paddingHorizontal: 18,
  },

  categoryContainer: {
    paddingHorizontal: 18,
    paddingRight: 30,
  },
});
