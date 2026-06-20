import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import OrderHeader from "../Components/OrderDetail/OrderHeader";
import OrderTimeline from "../Components/OrderDetail/OrderTimeline";
import OrderProductList from "../Components/OrderDetail/OrderProductList";
import OrderSummary from "../Components/OrderDetail/OrderSummary";
import OrderActions from "../Components/OrderDetail/OrderActions";

const OrderDetailScreen = ({ navigation }) => {
  const order = {
    id: "#GR20260620",
    status: "shipping",
    date: "20/06/2026",
    items: [
      {
        name: "Organic Avocado",
        price: 45000,
        qty: 2,
        image: "https://images.unsplash.com/photo-1601039641847-7857b994d704",
      },
    ],
  };

  const total = order.items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]}>
        <OrderHeader navigation={navigation} orderId={order.id} />
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <OrderTimeline status={order.status} />
        </View>

        <View style={styles.card}>
          <OrderProductList items={order.items} />
        </View>

        <View style={styles.card}>
          <OrderSummary total={total} shipping={15000} />
        </View>

        <OrderActions />
        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
};

export default OrderDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7FB",
  },

  card: {
    backgroundColor: "#fff",
    margin: 12,
    borderRadius: 16,
    padding: 16,
    elevation: 2,
  },
});
