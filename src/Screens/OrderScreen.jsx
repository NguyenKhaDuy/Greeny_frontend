import React, { useState } from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import OrderHeader from "../Components/Order/OrderHeader";
import OrderTabs from "../Components/Order/OrderTabs";
import OrderCard from "../Components/Order/OrderCard";

const ordersData = [
  {
    id: "1",
    name: "Organic Avocado Box",
    status: "Processing",
    total: 12.5,
    date: "20 Jun 2026",
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500",
  },
  {
    id: "2",
    name: "Fresh Vegetables Pack",
    status: "Shipping",
    total: 18.0,
    date: "18 Jun 2026",
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500",
  },
  {
    id: "3",
    name: "Fruit Combo Box",
    status: "Completed",
    total: 22.9,
    date: "15 Jun 2026",
    image: "https://images.unsplash.com/photo-1574226516831-e1dff420e37d?w=500",
  },
];

export default function OrderScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState("All");

  const filtered =
    activeTab === "All"
      ? ordersData
      : ordersData.filter((o) => o.status === activeTab);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F7F6" }}>
      <OrderHeader navigation={navigation} />

      <OrderTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <OrderCard item={item} navigation={navigation} />
        )}
        contentContainerStyle={{ padding: 16 }}
      />
    </SafeAreaView>
  );
}
