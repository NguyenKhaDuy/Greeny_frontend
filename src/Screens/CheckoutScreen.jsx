import React, { useState } from "react";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CheckoutHeader from "../Components/Checkout/CheckoutHeader";
import ShippingCard from "../Components/Checkout/ShippingCard";
import CouponList from "../Components/Checkout/CouponList";
import PaymentMethod from "../Components/Checkout/PaymentMethod";
import OrderSummary from "../Components/Checkout/OrderSummary";
import BottomButton from "../Components/Checkout/BottomButton";
import OrderItemsList from "../Components/Checkout/OrderItemsList";

export default function CheckoutScreen({ navigation }) {
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const orderItems = [
    {
      id: "1",
      name: "Organic Apple",
      quantity: 2,
      price: 25000,
      image: "https://picsum.photos/100",
    },
    {
      id: "2",
      name: "Banana",
      quantity: 1,
      price: 15000,
      image: "https://picsum.photos/101",
    },
    {
      id: "3",
      name: "Orange Juice",
      quantity: 1,
      price: 40000,
      image: "https://picsum.photos/102",
    },
  ];
  const coupons = [
    { id: "1", title: "SAVE10", desc: "Giảm 10% đơn hàng" },
    { id: "2", title: "FREESHIP", desc: "Miễn phí vận chuyển" },
    { id: "3", title: "NEWUSER", desc: "Giảm 20K cho user mới" },
  ];

  const payments = [
    { id: "card", title: "Credit / Debit Card", icon: "card-outline" },
    { id: "cod", title: "Cash on Delivery", icon: "cash-outline" },
    { id: "wallet", title: "E-Wallet", icon: "wallet-outline" },
  ];

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <CheckoutHeader navigation={navigation} />

      <ScrollView>
        <ShippingCard />
        <OrderItemsList items={orderItems} />
        <CouponList
          coupons={coupons}
          selected={selectedCoupon}
          setSelected={setSelectedCoupon}
        />
        <PaymentMethod
          payments={payments}
          selected={paymentMethod}
          setSelected={setPaymentMethod}
        />
        <OrderSummary />
        <BottomButton />
      </ScrollView>
    </SafeAreaView>
  );
}
