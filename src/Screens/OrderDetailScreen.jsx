import React, { useEffect, useState } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Text,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

import OrderHeader from "../Components/OrderDetail/OrderHeader";
import OrderTimeline from "../Components/OrderDetail/OrderTimeline";
import OrderProductList from "../Components/OrderDetail/OrderProductList";
import OrderSummary from "../Components/OrderDetail/OrderSummary";
import OrderActions from "../Components/OrderDetail/OrderActions";

const formatVND = (v) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(Number(v) || 0);

export default function OrderDetailScreen({ navigation, route }) {
  const { orderId } = route.params;

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const [showAllItems, setShowAllItems] = useState(false);

  useEffect(() => {
    fetchOrderDetail();
  }, []);

  const fetchOrderDetail = async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem("token");

      const res = await axios.get(
        `http://10.0.2.2:8080/api/user/orders/${orderId}`,
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        },
      );

      setOrder(res.data);
    } catch (err) {
      console.log("ORDER DETAIL ERROR:", err?.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatItems = (items = []) =>
    items.map((i) => ({
      name: i.variantName || i.plantTitle,
      price: i.unitPrice,
      qty: i.quantity,
      image: i.imageUrl,
    }));

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#2E7D32" />
      </SafeAreaView>
    );
  }

  if (!order) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>Order not found</Text>
      </SafeAreaView>
    );
  }

  const formattedItems = formatItems(order.items);

  const displayedItems = showAllItems
    ? formattedItems
    : formattedItems.slice(0, 3);

  const total =
    (order.items || []).reduce((s, i) => s + i.unitPrice * i.quantity, 0) +
    (order.shippingFee || 0);

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]}>
        <OrderHeader navigation={navigation} orderId={order.orderId} />
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ================= ORDER INFO ================= */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Order Info</Text>

          <Info label="Order ID" value={order.orderId} />
          <Info label="Status" value={order.statusLabel} />
          <Info label="Payment Status" value={order.paymentStatusLabel} />
          <Info label="Payment Method" value={order.payment?.method || "-"} />
          <Info label="Tracking Code" value={order.trackingCode || "-"} />
        </View>

        {/* ================= CUSTOMER ================= */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Customer</Text>

          <Info label="Name" value={order.receiverName} />
          <Info label="Phone" value={order.receiverPhone} />
          <Info label="Address" value={order.shippingAddress} />
        </View>

        {/* ================= TIMELINE ================= */}
        <View style={styles.card}>
          <OrderTimeline status={order.status} />
        </View>

        {/* ================= ITEMS ================= */}
        <View style={styles.card}>
          <OrderProductList items={displayedItems} />

          {formattedItems.length > 3 && (
            <Text
              onPress={() => setShowAllItems(!showAllItems)}
              style={styles.showMore}
            >
              {showAllItems
                ? "Show less"
                : `Show more (${formattedItems.length - 3})`}
            </Text>
          )}
        </View>

        {/* ================= PAYMENT ================= */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Payment</Text>

          <Info label="Subtotal" value={formatVND(order.subtotal)} />
          <Info label="Discount" value={formatVND(order.discountAmount)} />
          <Info label="Shipping Fee" value={formatVND(order.shippingFee)} />
          <Info label="Total" value={formatVND(order.totalPrice)} highlight />
        </View>

        {/* ================= NOTE ================= */}
        {order.notes ? (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Note</Text>
            <Text style={{ color: "#555" }}>{order.notes}</Text>
          </View>
        ) : null}

        {/* ================= ACTIONS ================= */}
        <OrderActions
          order={order}
          navigation={navigation}
          onCancelled={fetchOrderDetail}
        />

        {order.status === 4 && (
          <TouchableOpacity
            style={{
              marginHorizontal: 12,
              marginTop: 10,
              backgroundColor: "#2E7D32",
              padding: 14,
              borderRadius: 10,
              alignItems: "center",
            }}
            onPress={() =>
              navigation.navigate("Review", {
                order: order,
              })
            }
          >
            <Text
              style={{
                color: "#fff",
                fontWeight: "700",
              }}
            >
              Đánh giá đơn hàng
            </Text>
          </TouchableOpacity>
        )}

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

/* ================= INFO COMPONENT ================= */
const Info = ({ label, value, highlight }) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>

    <Text
      style={[
        styles.value,
        highlight && { color: "#2E7D32", fontWeight: "800" },
      ]}
      numberOfLines={3}
      ellipsizeMode="tail"
    >
      {value || "-"}
    </Text>
  </View>
);

/* ================= STYLE ================= */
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

  sectionTitle: {
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 10,
    color: "#222",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },

  label: {
    color: "#666",
  },

  value: {
    flex: 1,
    textAlign: "right",
    marginLeft: 12,
    fontWeight: "600",
    color: "#222",
  },

  showMore: {
    marginTop: 10,
    textAlign: "center",
    color: "#2E7D32",
    fontWeight: "700",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
