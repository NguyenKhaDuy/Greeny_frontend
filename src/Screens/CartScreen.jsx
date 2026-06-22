import React, { useCallback, useState, useMemo } from "react";
import { FlatList, ActivityIndicator, View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useFocusEffect } from "@react-navigation/native";

import CartHeader from "../Components/Cart/CartHeader";
import CartItem from "../Components/Cart/CartItem";
import OrderSummary from "../Components/Cart/OrderSummary";
import { useCart } from "../Contexts/CartContext";
import Toast from "../Components/Common/Toast";

export default function CartScreen() {
  const navigation = useNavigation();
  const { setCartCount } = useCart();

  const [cart, setCart] = useState(null);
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

  useFocusEffect(
    useCallback(() => {
      fetchCart();
    }, []),
  );

  const fetchCart = async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem("token");

      const res = await axios.get("http://10.0.2.2:8080/api/user/cart", {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      const data = res.data;

      const normalizedItems = (data.items || []).map((item) => ({
        ...item,
        checked: item.checked ?? false,
      }));

      setCart({ ...data, items: normalizedItems });

      setCartCount(normalizedItems.length || 0);
    } catch (err) {
      setCart({
        items: [],
        subtotal: 0,
        discountAmount: 0,
        shippingFee: 0,
        totalPrice: 0,
        totalItems: 0,
      });

      setCartCount(0);
    } finally {
      setLoading(false);
    }
  };

  // ✅ TOGGLE CHECKBOX
  const toggleItem = (id) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.cartItemId === id ? { ...item, checked: !item.checked } : item,
      ),
    }));
  };

  // =========================
  // ✅ UPDATE QUANTITY API
  // =========================
  const updateQuantity = async (cartItemId, type, currentQty) => {
    try {
      const token = await AsyncStorage.getItem("token");

      const newQuantity =
        type === "increase" ? currentQty + 1 : Math.max(1, currentQty - 1);

      await axios.put(
        `http://10.0.2.2:8080/api/user/cart/${cartItemId}`,
        { quantity: newQuantity },
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        },
      );

      setCart((prev) => ({
        ...prev,
        items: prev.items.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: newQuantity }
            : item,
        ),
      }));
    } catch (err) {
      showToast("Cập nhật thất bại", "error");
    }
  };

  // =========================
  // DELETE ITEM
  // =========================
  const deleteItem = async (cartItemId) => {
    try {
      const token = await AsyncStorage.getItem("token");

      await axios.delete(`http://10.0.2.2:8080/api/user/cart/${cartItemId}`, {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      setCart((prev) => ({
        ...prev,
        items: prev.items.filter((item) => item.cartItemId !== cartItemId),
      }));

      setCartCount((prev) => Math.max(0, prev - 1));

      showToast("Xóa thành công", "success");
    } catch (err) {
      showToast("Xóa thất bại", "error");
    }
  };

  // =========================
  // CLEAR ALL
  // =========================
  const clearAllCart = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      await axios.delete("http://10.0.2.2:8080/api/user/cart", {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      setCart((prev) => ({ ...prev, items: [] }));
      setCartCount(0);

      showToast("Đã xóa toàn bộ giỏ hàng", "success");
    } catch (err) {
      showToast("Xóa thất bại", "error");
    }
  };

  // =========================
  // CALC
  // =========================
  const checkedItems = useMemo(
    () => cart?.items?.filter((i) => i.checked) || [],
    [cart?.items],
  );

  const subtotal = useMemo(() => {
    return checkedItems.reduce((sum, item) => {
      const price = Number(item.unitPrice) || 0;
      const qty = Number(item.quantity) || 0;
      return sum + price * qty;
    }, 0);
  }, [checkedItems]);

  const itemCount = useMemo(() => {
    return checkedItems.reduce(
      (sum, item) => sum + (Number(item.quantity) || 0),
      0,
    );
  }, [checkedItems]);

  // =========================
  if (loading || !cart) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" color="#2E7D32" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F7F6" }}>
      <CartHeader
        cart={cart.items}
        navigation={navigation}
        onClearAll={clearAllCart}
      />

      {cart.items.length === 0 ? (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text>Cart is empty</Text>
        </View>
      ) : (
        <FlatList
          data={cart.items}
          keyExtractor={(i) => String(i.cartItemId)}
          contentContainerStyle={{
            padding: 16,
            paddingBottom: 140,
          }}
          renderItem={({ item }) => (
            <CartItem
              item={{
                id: item.cartItemId,
                name: item.variantName || item.plantTitle,
                price: Number(item.unitPrice) || 0,
                qty: Number(item.quantity) || 0,
                image: item.imageUrl,
                stock: item.stock,
                checked: item.checked ?? false,
              }}
              onToggle={() => toggleItem(item.cartItemId)}
              onIncrease={() =>
                updateQuantity(item.cartItemId, "increase", item.quantity)
              }
              onDecrease={() =>
                updateQuantity(item.cartItemId, "decrease", item.quantity)
              }
              onDelete={() => deleteItem(item.cartItemId)}
            />
          )}
          ListFooterComponent={() => (
            <OrderSummary subtotal={subtotal} itemCount={itemCount} />
          )}
        />
      )}

      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
      />
    </SafeAreaView>
  );
}
