import React, { useState, useMemo, useEffect } from "react";
import {
  ScrollView,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

import CheckoutHeader from "../Components/Checkout/CheckoutHeader";
import ShippingCard from "../Components/Checkout/ShippingCard";
import CouponList from "../Components/Checkout/CouponList";
import PaymentMethod from "../Components/Checkout/PaymentMethod";
import OrderSummary from "../Components/Checkout/OrderSummary";
import BottomButton from "../Components/Checkout/BottomButton";
import OrderItemsList from "../Components/Checkout/OrderItemsList";
import Toast from "../Components/Common/Toast";

export default function CheckoutScreen({ navigation, route }) {
  const { items = [], subtotal = 0, itemCount = 0 } = route.params || {};

  const [coupon, setCoupon] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [note, setNote] = useState("");

  const [loading, setLoading] = useState(false);

  const [toast, setToast] = useState({
    visible: false,
    message: "",
    type: "success",
  });

  const showToast = (message, type = "success") => {
    setToast({ visible: true, message, type });

    setTimeout(() => {
      setToast({ visible: false, message: "", type: "success" });
    }, 2000);
  };

  const orderItems = useMemo(() => {
    return items.map((i) => ({
      id: i.cartItemId,
      name: i.variantName || i.plantTitle,
      quantity: i.quantity,
      price: Number(i.unitPrice) || 0,
      image: i.imageUrl,
    }));
  }, [items]);

  const discount = useMemo(() => coupon?.discount || 0, [coupon]);
  const total = Math.max(subtotal - discount, 0);

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      const res = await axios.get("http://10.0.2.2:8080/api/user/addresses", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = res.data || [];
      setAddresses(data);

      const defaultAddr = data.find((a) => a.isDefault);
      setSelectedAddress(defaultAddr || data[0] || null);
    } catch (err) {
      console.log("GET ADDRESS ERROR", err);
    }
  };

  const handleCheckout = async () => {
    try {
      if (!selectedAddress) {
        alert("Please select address");
        return;
      }

      setLoading(true);

      const token = await AsyncStorage.getItem("token");

      const payload = {
        cartItemIds: items.map((i) => i.cartItemId),

        addressId: selectedAddress?.addressId || null,

        address: {
          receiverName: selectedAddress?.receiverName,
          receiverPhone: selectedAddress?.receiverPhone,
          addressDetail: selectedAddress?.fullAddress,
          wardName: selectedAddress?.wardName,
          districtName: selectedAddress?.districtName,
          provinceName: selectedAddress?.provinceName,
          type: selectedAddress?.type,
          isDefault: selectedAddress?.isDefault,
        },

        couponCode: coupon?.code || null,
        paymentMethod: paymentMethod,
        notes: note,
      };

      const res = await axios.post(
        "http://10.0.2.2:8080/api/user/orders/checkout",
        payload,
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
            "Content-Type": "application/json",
          },
        },
      );

      console.log("ORDER SUCCESS:");

      // showToast("Order placed successfully!", "success");

      navigation.navigate("Order", {
        successMessage: "Order placed successfully!",
      });
    } catch (err) {
      showToast("CHECKOUT ERROR:", err?.response?.data || err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F7F6" }}>
      <CheckoutHeader navigation={navigation} />

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* SHIPPING */}
        <ShippingCard
          addresses={addresses}
          selectedAddress={selectedAddress}
          onSelect={setSelectedAddress}
        />

        {/* ITEMS */}
        <OrderItemsList items={orderItems} />

        {/* COUPON */}
        <CouponList subtotal={subtotal} onApplyCoupon={setCoupon} />

        {/* PAYMENT */}
        <PaymentMethod
          payments={[
            { id: "ONLINE", title: "Online mock", icon: "card-outline" },
            { id: "COD", title: "Cash on Delivery", icon: "cash-outline" },
          ]}
          selected={paymentMethod}
          setSelected={setPaymentMethod}
        />

        {/* NOTE */}
        <View style={styles.noteBox}>
          <Text style={styles.noteTitle}>Order Note</Text>

          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="Ghi chú đơn hàng..."
            multiline
            style={styles.noteInput}
          />
        </View>

        {/* SUMMARY */}
        <OrderSummary
          subtotal={subtotal}
          discount={discount}
          total={total}
          itemCount={itemCount}
        />
      </ScrollView>

      {/* BUTTON */}
      <TouchableOpacity
        style={styles.checkoutBtn}
        onPress={handleCheckout}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.checkoutText}>Place Order</Text>
        )}
      </TouchableOpacity>
      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  noteBox: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    padding: 14,
  },
  noteTitle: {
    fontWeight: "800",
    marginBottom: 10,
  },
  noteInput: {
    height: 90,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 12,
    padding: 10,
    textAlignVertical: "top",
  },

  checkoutBtn: {
    position: "absolute",
    bottom: 20,
    left: 16,
    right: 16,
    backgroundColor: "#2E7D32",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  checkoutText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
  },
});
