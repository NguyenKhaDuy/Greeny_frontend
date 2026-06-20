import React, { useState } from "react";
import { FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import CartHeader from "../Components/Cart/CartHeader";
import CartItem from "../Components/Cart/CartItem";
import OrderSummary from "../Components/Cart/OrderSummary";

export default function CartScreen() {
  const navigation = useNavigation();

  const [cart, setCart] = useState([
    {
      id: "1",
      name: "Organic Avocado",
      price: 4.5,
      qty: 2,
      checked: true,
      image:
        "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500",
    },
    {
      id: "2",
      name: "Fresh Broccoli",
      price: 3.2,
      qty: 1,
      checked: false,
      image:
        "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500",
    },
    {
      id: "3",
      name: "Banana",
      price: 2.8,
      qty: 3,
      checked: true,
      image:
        "https://images.unsplash.com/photo-1574226516831-e1dff420e37d?w=500",
    },
  ]);

  const toggleCheck = (id) => {
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i)),
    );
  };

  const increase = (id) => {
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)),
    );
  };

  const decrease = (id) => {
    setCart((prev) =>
      prev.map((i) =>
        i.id === id && i.qty > 1 ? { ...i, qty: i.qty - 1 } : i,
      ),
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const total = cart
    .filter((i) => i.checked)
    .reduce((s, i) => s + i.price * i.qty, 0)
    .toFixed(2);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F7F6" }}>
      <CartHeader cart={cart} navigation={navigation} />

      <FlatList
        data={cart}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onToggle={() => toggleCheck(item.id)}
            onIncrease={() => increase(item.id)}
            onDecrease={() => decrease(item.id)}
            onDelete={() => removeItem(item.id)}
          />
        )}
        contentContainerStyle={{ padding: 16, paddingBottom: 140 }}
        ListFooterComponent={<OrderSummary cart={cart} total={total} />}
      />
    </SafeAreaView>
  );
}
