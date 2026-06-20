import React, { useState } from "react";
import { SafeAreaView, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";

import ProductHeader from "../Components/Product/ProductHeader";
import SearchBar from "../Components/Product/SearchBar";
import CategoryList from "../Components/Product/CategoryList";
import ProductCard from "../Components/Product/ProductCard";

const categories = ["All", "Vegetables", "Fruits", "Organic", "Dairy"];

const products = [
  {
    id: "1",
    name: "Fresh Broccoli",
    price: "25.000đ",
    image: "https://images.unsplash.com/photo-1584270354949-c26b0d5b4b8a",
  },
  {
    id: "2",
    name: "Organic Apple",
    price: "30.000đ",
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
  },
  {
    id: "3",
    name: "Carrot Pack",
    price: "18.000đ",
    image: "https://images.unsplash.com/photo-1447175008436-054170c2e979",
  },
  {
    id: "4",
    name: "Fresh Tomato",
    price: "22.000đ",
    image: "https://images.unsplash.com/photo-1546470427-6fcd7c8b1c0f",
  },
];

export default function ProductScreen() {
  const [active, setActive] = useState("All");
  const navigation = useNavigation();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F4F6F8" }}>
      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(i) => i.id}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        ListHeaderComponent={
          <>
            <ProductHeader />
            <SearchBar />
            <CategoryList
              categories={categories}
              active={active}
              setActive={setActive}
            />
          </>
        }
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            onPress={() =>
              navigation.navigate("ProductDetail", { product: item })
            }
          />
        )}
      />
    </SafeAreaView>
  );
}
