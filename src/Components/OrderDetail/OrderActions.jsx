import React, { useState } from "react";
import {
  View,
  TouchableOpacity,
  Text,
  Alert,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function OrderActions({ order, navigation, onCancelled }) {
  const [loading, setLoading] = useState(false);

  const canCancel =
    order.status === 0 || order.status === 1 || order.status === 2;
    

  const handleCancel = async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem("token");
      

      await axios.post(
        `http://10.0.2.2:8080/api/user/orders/${order.orderId}/cancel`,
        {},
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        },
      );

      // reload detail
      onCancelled?.();

      navigation.navigate("Order", {
        successMessage: "Hủy đơn hàng thành công",
      });
    } catch (err) {
      console.log(err?.response?.data || err.message);

      navigation.navigate("Order", {
        successMessage: "Hủy đơn hàng thất bại",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!canCancel) return null;

  return (
    <View style={{ padding: 16 }}>
      <TouchableOpacity
        onPress={handleCancel}
        disabled={loading}
        style={{
          backgroundColor: "#E53935",
          padding: 14,
          borderRadius: 12,
        }}
      >
        <Text style={{ color: "#fff", textAlign: "center", fontWeight: "700" }}>
          {loading ? "Cancelling..." : "Cancel Order"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

/* ================= STYLE ================= */
const styles = StyleSheet.create({
  container: {
    padding: 16,
  },

  btn: {
    backgroundColor: "#E53935",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  text: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
});
