import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import ProductReview from "../Components/Product/ProductReview";

export default function ProductDetailScreen() {
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedType, setSelectedType] = useState("Organic");

  const navigation = useNavigation();
  const product = {
    name: "Organic Avocado",
    price: 4.5,
    rating: 4.8,
    desc: "Fresh organic avocado rich in healthy fats, perfect for salad, smoothie or breakfast toast.",
    images: [
      "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=800",
      "https://images.unsplash.com/photo-1519162808019-7de1683fa2ad?w=800",
      "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=800",
    ],
    sizes: ["S", "M", "L"],
    types: ["Organic", "Normal", "Premium"],
    reviews: [
      {
        name: "John Doe",
        rating: 5,
        comment: "Very fresh and tasty avocado! Will buy again.",
        avatar: "https://i.pravatar.cc/150?img=1",
      },
      {
        name: "Anna",
        rating: 4,
        comment: "Good quality but a bit small.",
        avatar: "https://i.pravatar.cc/150?img=5",
      },
    ],
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ===== HEADER ===== */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-back" size={22} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Detail</Text>

          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="heart-outline" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* ===== IMAGE ===== */}
        <Image
          source={{ uri: product.images[activeImage] }}
          style={styles.mainImage}
        />

        {/* THUMBNAIL */}
        <FlatList
          data={product.images}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 10, paddingHorizontal: 12 }}
          renderItem={({ item, index }) => (
            <TouchableOpacity onPress={() => setActiveImage(index)}>
              <Image
                source={{ uri: item }}
                style={[
                  styles.thumb,
                  activeImage === index && styles.thumbActive,
                ]}
              />
            </TouchableOpacity>
          )}
        />

        <View style={styles.content}>
          {/* NAME */}
          <Text style={styles.name}>{product.name}</Text>

          {/* RATING */}
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={14} color="#F4B400" />
            <Text style={styles.rating}>{product.rating}</Text>
            <Text style={styles.gray}>• Fresh Farm</Text>
          </View>

          {/* PRICE */}
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>

          {/* TYPE */}
          <Text style={styles.label}>Type</Text>
          <View style={styles.row}>
            {product.types.map((t) => (
              <TouchableOpacity
                key={t}
                onPress={() => setSelectedType(t)}
                style={[
                  styles.option,
                  selectedType === t && styles.optionActive,
                ]}
              >
                <Text
                  style={[
                    styles.optionText,
                    selectedType === t && styles.optionTextActive,
                  ]}
                >
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* SIZE */}
          <Text style={styles.label}>Size</Text>
          <View style={styles.row}>
            {product.sizes.map((s) => (
              <TouchableOpacity
                key={s}
                onPress={() => setSelectedSize(s)}
                style={[
                  styles.sizeBox,
                  selectedSize === s && styles.sizeActive,
                ]}
              >
                <Text
                  style={[
                    styles.sizeText,
                    selectedSize === s && styles.sizeTextActive,
                  ]}
                >
                  {s}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* DESCRIPTION */}
          <Text style={styles.label}>Description</Text>
          <Text style={styles.desc}>{product.desc}</Text>

          {/* QTY */}
          <View style={styles.qtyRow}>
            <Text style={styles.label}>Quantity</Text>

            <View style={styles.qtyBox}>
              <TouchableOpacity
                onPress={() => setQty(Math.max(1, qty - 1))}
                style={styles.qtyBtn}
              >
                <Ionicons name="remove" size={18} color="#2E7D32" />
              </TouchableOpacity>

              <Text style={styles.qty}>{qty}</Text>

              <TouchableOpacity
                onPress={() => setQty(qty + 1)}
                style={styles.qtyBtn}
              >
                <Ionicons name="add" size={18} color="#2E7D32" />
              </TouchableOpacity>
            </View>
          </View>

          <ProductReview reviews={product.reviews} />
        </View>
      </ScrollView>

      {/* ===== BOTTOM BAR ===== */}
      <View style={styles.bottom}>
        <View>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalPrice}>
            ${(product.price * qty).toFixed(2)}
          </Text>
        </View>

        <TouchableOpacity style={styles.cartBtn}>
          <Ionicons name="cart" size={18} color="#fff" />
          <Text style={styles.cartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

/* ===== STYLE ===== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F8F7",
  },

  /* HEADER */
  header: {
    position: "absolute",
    top: 40,
    left: 0,
    right: 0,
    zIndex: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    alignItems: "center",
  },

  headerTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  iconBtn: {
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 8,
    borderRadius: 12,
  },

  /* IMAGE */
  mainImage: {
    width: "100%",
    height: 320,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },

  thumb: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: 10,
    opacity: 0.6,
  },

  thumbActive: {
    opacity: 1,
    borderWidth: 2,
    borderColor: "#2E7D32",
  },

  content: {
    padding: 16,
  },

  name: {
    fontSize: 20,
    fontWeight: "700",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  rating: {
    marginLeft: 4,
    fontSize: 13,
    fontWeight: "600",
  },

  gray: {
    marginLeft: 6,
    fontSize: 12,
    color: "#777",
  },

  price: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: "800",
    color: "#2E7D32",
  },

  label: {
    marginTop: 16,
    fontSize: 14,
    fontWeight: "700",
  },

  row: {
    flexDirection: "row",
    marginTop: 8,
  },

  option: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginRight: 10,
  },

  optionActive: {
    backgroundColor: "#2E7D32",
  },

  optionText: {
    fontSize: 12,
    color: "#333",
  },

  optionTextActive: {
    color: "#fff",
  },

  sizeBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  sizeActive: {
    backgroundColor: "#2E7D32",
  },

  sizeText: {
    fontWeight: "600",
  },

  sizeTextActive: {
    color: "#fff",
  },

  desc: {
    marginTop: 8,
    fontSize: 13,
    color: "#666",
    lineHeight: 20,
  },

  qtyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  qtyBox: {
    flexDirection: "row",
    alignItems: "center",
  },

  qtyBtn: {
    backgroundColor: "#E8F5E9",
    padding: 6,
    borderRadius: 10,
  },

  qty: {
    marginHorizontal: 12,
    fontWeight: "700",
  },

  bottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },

  totalLabel: {
    fontSize: 12,
    color: "#777",
  },

  totalPrice: {
    fontSize: 16,
    fontWeight: "800",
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
});
