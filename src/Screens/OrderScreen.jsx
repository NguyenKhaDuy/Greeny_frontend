import React, { useState, useEffect } from "react";
import { FlatList, ActivityIndicator, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

import OrderHeader from "../Components/Order/OrderHeader";
import OrderTabs from "../Components/Order/OrderTabs";
import OrderCard from "../Components/Order/OrderCard";
import Toast from "../Components/Common/Toast";

const formatVND = (value) => {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(Number(value) || 0);
};

export default function OrderScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState("All");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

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

  const route = useRoute();

  useEffect(() => {
    if (route.params?.successMessage) {
      showToast(route.params.successMessage, "success");

      navigation.setParams({
        successMessage: null,
      });
    }
  }, [route.params]);

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem("token");

      const res = await axios.get("http://10.0.2.2:8080/api/user/orders", {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      const data = res.data || [];

      // map backend → UI format
      const mapped = data.map((o) => ({
        id: o.orderId,
        name: o.items?.[0]?.plantTitle || "Order",
        status: mapStatus(o.status),
        total: formatVND(o.totalPrice),
        date: formatDate(o.createdAt),
        paymentStatus: o.paymentStatus,
        method: o.payment?.method,
        image:
          o.items?.[0]?.imageUrl ||
          "https://via.placeholder.com/300x300.png?text=No+Image",
      }));

      setOrders(mapped);
    } catch (err) {
      console.log("GET ORDERS ERROR:", err?.response?.data || err.message);
      showToast("Failed to load orders", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const mapStatus = (status) => {
    switch (status) {
      case 0:
        return "Processing"; // Pending
      case 1:
        return "Processing"; // Confirmed
      case 2:
        return "Processing"; // Preparing

      case 3:
        return "Shipping";
      case 4:
        return "Completed";
      case 5:
        return "Canceled";
      case 6:
        return "Returned";

      default:
        return "Processing";
    }
  };

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString("vi-VN");
    } catch {
      return "";
    }
  };

  const filtered = (() => {
    switch (activeTab) {
      case "Processing":
        return orders.filter((o) => ["Processing"].includes(o.status));

      case "Shipping":
        return orders.filter((o) => o.status === "Shipping");

      case "Completed":
        return orders.filter((o) => o.status === "Completed");

      case "Canceled":
        return orders.filter((o) => o.status === "Canceled");

      case "Returned":
        return orders.filter((o) => o.status === "Returned");

      default:
        return orders;
    }
  })();

  // =========================
  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" color="#2E7D32" />
      </SafeAreaView>
    );
  }

  const handlePayment = async (orderId) => {
    try {
      const token = await AsyncStorage.getItem("token");

      await axios.post(
        `http://10.0.2.2:8080/api/user/orders/${orderId}/payment/mock`,
        {},
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        },
      );

      showToast("Thanh toán thành công");

      // load lại danh sách đơn hàng
      fetchOrders();
    } catch (err) {
      console.log(err?.response?.data || err.message);

      showToast(err?.response?.data?.message || "Thanh toán thất bại", "error");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F7F6" }}>
      <OrderHeader navigation={navigation} />

      <OrderTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <OrderCard
            item={item}
            navigation={navigation}
            onPay={handlePayment}
          />
        )}
        contentContainerStyle={{ padding: 16 }}
      />

      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
      />
    </SafeAreaView>
  );
}
