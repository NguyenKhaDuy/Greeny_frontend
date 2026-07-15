import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import { useNavigation, useRoute } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import ProductReview from "../Components/Product/ProductReview";
import Toast from "../Components/Common/Toast";

const { width } = Dimensions.get("window");

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1547516508-8c7c0c1b8b8c?w=800";

export default function ProductDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { plantId } = route.params;
  const [careProfile, setCareProfile] = useState(null);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const [qty, setQty] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [adding, setAdding] = useState(false);

  const [toast, setToast] = useState({
    visible: false,
    message: "",
    type: "success",
  });

  const showToast = (message, type = "success") => {
    setToast({
      visible: true,
      message,
      type,
    });

    setTimeout(() => {
      setToast({ visible: false, message: "", type: "success" });
    }, 2000);
  };

  useEffect(() => {
    fetchDetail();
  }, [plantId]);

  const fetchCareProfile = async (title) => {
    try {
      const token = await AsyncStorage.getItem("token");

      const res = await axios.get(
        "http://10.0.2.2:8080/api/user/care-profiles",
        {
          params: {
            plant: title,
          },
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        },
      );

      if (res.data && res.data.length > 0) {
        setCareProfile(res.data[0]);
      } else {
        setCareProfile(null);
      }
    } catch (err) {
      console.log("CARE PROFILE ERROR:", err.response?.data || err.message);
    }
  };

  const fetchDetail = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `http://10.0.2.2:8080/api/shop/plants/${plantId}`,
      );

      const data = res.data;
      const normalizedVariants = (data.variants || []).map((v) => ({
        ...v,
        variantId: String(v.variantId),
      }));

      const normalizedProduct = {
        ...data,
        variants: normalizedVariants,
      };

      setProduct(normalizedProduct);

      if (normalizedVariants.length > 0) {
        setSelectedVariant(normalizedVariants[0]);
      }

      await fetchCareProfile(data.title);
    } catch (e) {
      console.log("FETCH ERROR:", e.message);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async () => {
    if (!selectedVariant?.variantId) return;

    try {
      setAdding(true);

      const token = await AsyncStorage.getItem("token");

      await axios.post(
        "http://10.0.2.2:8080/api/user/cart",
        {
          variantId: selectedVariant.variantId,
          quantity: qty,
        },
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
            "Content-Type": "application/json",
          },
        },
      );

      showToast("Thêm sản phẩm vào giỏ hàng thành công", "success");
    } catch (err) {
      console.log("ADD CART ERROR:", err.response?.data || err.message);

      showToast("Thêm sản phẩm thất bại", "error");
    } finally {
      setAdding(false);
    }
  };

  if (loading || !product) {
    return (
      <SafeAreaView style={styles.loading}>
        <ActivityIndicator size="large" color="#2E7D32" />
      </SafeAreaView>
    );
  }

  const image = selectedVariant?.imageUrl || product.imageUrl || DEFAULT_IMAGE;

  const price =
    selectedVariant?.effectivePrice ||
    selectedVariant?.price ||
    product.minPrice ||
    0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HERO */}
        <View style={styles.hero}>
          <Image
            key={selectedVariant?.variantId}
            source={{ uri: image }}
            style={styles.heroImage}
          />

          <View style={styles.topBar}>
            <Pressable
              style={styles.iconBtn}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="chevron-back" size={22} color="#fff" />
            </Pressable>

            <Pressable style={styles.iconBtn}>
              <Ionicons name="heart-outline" size={20} color="#fff" />
            </Pressable>
          </View>
        </View>

        {/* CONTENT */}
        <View style={styles.content}>
          <Text style={styles.title}>{product.title}</Text>

          <View style={styles.rowBetween}>
            <Text style={styles.price}>{price.toLocaleString()} ₫</Text>
            <Text style={styles.stock}>
              Stock: {selectedVariant?.quantity ?? 0}
            </Text>
          </View>

          <Text style={styles.desc}>{product.description}</Text>

          {careProfile && (
            <>
              <Text style={styles.sectionTitle}>Plant Care</Text>

              <View style={styles.careCard}>
                <View style={styles.careItem}>
                  <Ionicons name="sunny-outline" size={20} color="#F9A825" />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.careLabel}>Light</Text>
                    <Text style={styles.careValue}>
                      {careProfile.lightRequirement}
                    </Text>
                  </View>
                </View>

                <View style={styles.careItem}>
                  <Ionicons name="water-outline" size={20} color="#2196F3" />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.careLabel}>Watering</Text>
                    <Text style={styles.careValue}>
                      {careProfile.wateringFrequency}
                    </Text>
                  </View>
                </View>

                <View style={styles.careItem}>
                  <Ionicons name="leaf-outline" size={20} color="#2E7D32" />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.careLabel}>Humidity</Text>
                    <Text style={styles.careValue}>
                      {careProfile.humidityRequirement}
                    </Text>
                  </View>
                </View>

                <View style={styles.careItem}>
                  <Ionicons
                    name="information-circle-outline"
                    size={20}
                    color="#666"
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.careLabel}>Instructions</Text>
                    <Text style={styles.careValue}>
                      {careProfile.careInstruction}
                    </Text>
                  </View>
                </View>
              </View>
            </>
          )}

          {/* VARIANTS */}
          <Text style={styles.sectionTitle}>Variants</Text>

          {product.variants?.map((v) => {
            const isSelected = selectedVariant?.variantId === v.variantId;

            return (
              <Pressable
                key={v.variantId}
                onPress={() => setSelectedVariant(v)}
                style={[styles.card, isSelected && styles.cardActive]}
              >
                <View style={styles.variantRow}>
                  {isSelected && (
                    <Ionicons
                      name="checkmark-circle"
                      size={20}
                      color="#2E7D32"
                    />
                  )}

                  <View style={{ flex: 1 }}>
                    <Text style={styles.variantName}>{v.name}</Text>

                    <Text
                      style={{
                        color: "#2E7D32",
                        fontWeight: "700",
                        marginTop: 4,
                      }}
                    >
                      {(v.effectivePrice ?? v.price).toLocaleString()} ₫
                    </Text>

                    <Text
                      style={{
                        color: "#666",
                        fontSize: 12,
                      }}
                    >
                      Stock: {v.quantity}
                    </Text>
                  </View>
                </View>

                <Image
                  source={{
                    uri: v.imageUrl || product.imageUrl || DEFAULT_IMAGE,
                  }}
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 10,
                  }}
                />
              </Pressable>
            );
          })}

          {/* QTY */}
          <Text style={styles.sectionTitle}>Quantity</Text>

          <View style={styles.qtyBox}>
            <Pressable
              onPress={() => setQty(Math.max(1, qty - 1))}
              style={styles.qtyBtn}
            >
              <Ionicons name="remove" size={18} color="#2E7D32" />
            </Pressable>

            <Text style={styles.qty}>{qty}</Text>

            <Pressable onPress={() => setQty(qty + 1)} style={styles.qtyBtn}>
              <Ionicons name="add" size={18} color="#2E7D32" />
            </Pressable>
          </View>

          <ProductReview reviews={product.reviews || []} />
        </View>
      </ScrollView>

      {/* BOTTOM */}
      <View style={styles.bottom}>
        <View>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalPrice}>
            {(price * qty).toLocaleString()} ₫
          </Text>
        </View>

        <Pressable
          style={[styles.cartBtn, adding && { opacity: 0.6 }]}
          onPress={addToCart}
          disabled={adding}
        >
          {adding ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons name="cart" size={18} color="#fff" />
              <Text style={styles.cartText}>Add to Cart</Text>
            </>
          )}
        </Pressable>
      </View>

      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
      />
    </SafeAreaView>
  );
}

/* ================= STYLE ================= */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F6F8F7" },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  hero: { position: "relative" },

  heroImage: {
    width: width,
    height: 320,
  },

  topBar: {
    position: "absolute",
    top: 40,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },

  iconBtn: {
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 8,
    borderRadius: 12,
  },

  content: { padding: 16 },

  title: { fontSize: 22, fontWeight: "800", color: "#111" },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },

  price: { fontSize: 18, fontWeight: "800", color: "#2E7D32" },

  stock: { fontSize: 12, color: "#777" },

  desc: {
    marginTop: 10,
    fontSize: 13,
    color: "#666",
    lineHeight: 20,
  },

  sectionTitle: {
    marginTop: 18,
    fontSize: 15,
    fontWeight: "800",
  },

  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 14,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#eee",
  },

  cardActive: {
    borderColor: "#2E7D32",
    backgroundColor: "#E8F5E9",
  },

  variantRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  variantName: { fontWeight: "700" },

  variantSku: {
    fontSize: 12,
    color: "#888",
    marginTop: 4,
  },

  qtyBox: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  qtyBtn: {
    backgroundColor: "#E8F5E9",
    padding: 8,
    borderRadius: 10,
  },

  qty: {
    marginHorizontal: 16,
    fontSize: 16,
    fontWeight: "700",
  },

  bottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#fff",
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },

  totalLabel: { fontSize: 12, color: "#777" },

  totalPrice: {
    fontSize: 16,
    fontWeight: "900",
    color: "#2E7D32",
  },

  cartBtn: {
    flexDirection: "row",
    backgroundColor: "#2E7D32",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: "center",
  },

  cartText: {
    color: "#fff",
    marginLeft: 6,
    fontWeight: "600",
  },

  careCard: {
    marginTop: 12,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
  },

  careItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 16,
  },

  careLabel: {
    fontWeight: "700",
    color: "#222",
    marginBottom: 4,
    marginLeft: 10,
  },

  careValue: {
    color: "#666",
    lineHeight: 20,
    marginLeft: 10,
  },
});
