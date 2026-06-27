import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import StatusBadge from "./StatusBadge";

export default function OrderCard({ item, navigation, onPay }) {
  const showPayButton =
    item.paymentStatus === 0 && item.method === "ONLINE_MOCK";

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={styles.card}
      onPress={() =>
        navigation.navigate("OrderDetail", {
          orderId: item.id,
        })
      }
    >
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.content}>
        <Text numberOfLines={1} style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.date}>{item.date}</Text>

        <View style={styles.bottomRow}>
          <View>
            <Text style={styles.total}>{item.total}</Text>

            <View style={{ marginTop: 6 }}>
              <StatusBadge status={item.status} />
            </View>
          </View>

          {showPayButton && (
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.payButton}
              onPress={(e) => {
                e.stopPropagation();
                onPay(item.id);
              }}
            >
              <Ionicons
                name="card"
                size={15}
                color="#fff"
                style={{ marginRight: 5 }}
              />

              <Text style={styles.payButtonText}>Thanh toán</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <Ionicons
        name="chevron-forward"
        size={20}
        color="#BDBDBD"
        style={{ marginLeft: 8 }}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 12,
    marginBottom: 14,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 3,
  },

  image: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: "#f5f5f5",
  },

  content: {
    flex: 1,
    marginLeft: 12,
  },

  name: {
    fontSize: 15,
    fontWeight: "700",
    color: "#222",
  },

  date: {
    marginTop: 3,
    fontSize: 12,
    color: "#8A8A8A",
  },

  bottomRow: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },

  total: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2E7D32",
  },

  payButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2E7D32",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 30,

    shadowColor: "#2E7D32",
    shadowOpacity: 0.25,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },

    elevation: 2,
  },

  payButtonText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
});
