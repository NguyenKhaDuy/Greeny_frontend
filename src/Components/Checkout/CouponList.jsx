import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ActivityIndicator,
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function CouponList({ subtotal = 0, onApplyCoupon }) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const calculateDiscountFallback = (coupon) => {
    if (!coupon) return 0;

    if (coupon.type === 0) {
      return Math.floor((subtotal * coupon.value) / 100);
    }

    if (coupon.type === 1) {
      return coupon.value;
    }

    return 0;
  };

  const validateCoupon = async () => {
    if (!code.trim()) return;

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const token = await AsyncStorage.getItem("token");

      const res = await axios.post(
        "http://10.0.2.2:8080/api/user/coupons/validate",
        {
          couponCode: code.trim(),
          subtotal,
        },
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        },
      );

      const data = res.data;
      console.log(data);

      if (!data.valid) {
        setError(data.message || "Mã không hợp lệ");
        onApplyCoupon(null);
        return;
      }

      const discount = data.discountAmount ?? calculateDiscountFallback(data);

      const couponData = {
        id: data.couponId,
        code: data.code,
        type: data.type,
        value: data.value,
        discount,
        message: data.message,
      };

      setSuccess(data.message || "Áp dụng thành công");
      setError("");

      onApplyCoupon(couponData);
    } catch (err) {
      setError("Không thể kiểm tra mã giảm giá");
      onApplyCoupon(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Coupon</Text>

      <View style={styles.inputRow}>
        <TextInput
          value={code}
          onChangeText={setCode}
          placeholder="Nhập mã giảm giá"
          style={styles.input}
        />

        <TouchableOpacity onPress={validateCoupon} style={styles.btn}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.btnText}>Apply</Text>
          )}
        </TouchableOpacity>
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
      {success ? <Text style={styles.success}>{success}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    padding: 14,
  },
  title: { fontWeight: "800", marginBottom: 10 },
  inputRow: { flexDirection: "row", gap: 10 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 42,
  },
  btn: {
    backgroundColor: "#2E7D32",
    paddingHorizontal: 16,
    justifyContent: "center",
    borderRadius: 10,
  },
  btnText: { color: "#fff", fontWeight: "700" },
  error: { color: "#E53935", marginTop: 8, fontSize: 12 },
  success: { color: "#2E7D32", marginTop: 8, fontSize: 12 },
});
