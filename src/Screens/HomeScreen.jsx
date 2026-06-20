import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";

import HomeHeader from "../Components/Home/HomeHeader";
import SearchBar from "../Components/Home/SearchBar";
import ActionCard from "../Components/Home/ActionCard";
import FeatureCard from "../Components/Home/FeatureCard";
import ListItem from "../Components/Home/ListItem";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <HomeHeader />

        <SearchBar />

        <Section title="Quick Actions">
          <View style={styles.row}>
            <ActionCard icon="leaf" title="Product" />
            <ActionCard icon="sparkles" title="Green AI" />
            <ActionCard icon="notifications" title="Notify" />
          </View>
        </Section>

        <Section title="Today Insights">
          <FeatureCard />
        </Section>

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
  <>
    <Text style={{ fontSize: 16, fontWeight: "600", marginVertical: 12 }}>
      {title}
    </Text>
    {children}
  </>
);

import { Text } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7F9",
    paddingHorizontal: 18,
    paddingTop: 50,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
