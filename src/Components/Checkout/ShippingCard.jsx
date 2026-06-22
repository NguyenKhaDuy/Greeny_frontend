import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ShippingCard() {
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [visible, setVisible] = useState(false);

  const addresses = [
    {
      id: "1",
      name: "Home",
      detail: "123 Green Street, HCM City",
    },
    {
      id: "2",
      name: "Office",
      detail: "45 Nguyen Hue, District 1, HCM City",
    },
    {
      id: "3",
      name: "Parents House",
      detail: "78 Le Loi, Bac Lieu",
    },
  ];

  const current = selectedAddress || addresses[0];

  const handleSelect = (item) => {
    setSelectedAddress(item);
    setVisible(false);
  };

  return (
    <>
      {/* MAIN CARD */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => setVisible(true)}
        activeOpacity={0.8}
      >
        <Text style={styles.title}>Shipping Address</Text>

        <View style={styles.row}>
          <Ionicons name="location-outline" size={18} color="#2E7D32" />
          <View>
            <Text style={styles.name}>{current.name}</Text>
            <Text style={styles.text}>{current.detail}</Text>
          </View>
        </View>

        <View style={styles.changeRow}>
          <Text style={styles.changeText}>Tap to change</Text>
          <Ionicons name="chevron-forward" size={16} color="#2E7D32" />
        </View>
      </TouchableOpacity>

      {/* MODAL */}
      <Modal visible={visible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Select Address</Text>

            <FlatList
              data={addresses}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.addressItem}
                  onPress={() => handleSelect(item)}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.text}>{item.detail}</Text>
                  </View>

                  {selectedAddress?.id === item.id && (
                    <Ionicons
                      name="checkmark-circle"
                      size={20}
                      color="#2E7D32"
                    />
                  )}
                </TouchableOpacity>
              )}
            />

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setVisible(false)}
            >
              <Text style={{ color: "#fff", fontWeight: "700" }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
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

  title: {
    fontWeight: "800",
    marginBottom: 10,
  },

  row: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },

  name: {
    fontWeight: "700",
    color: "#222",
  },

  text: {
    fontSize: 13,
    color: "#555",
  },

  changeRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 10,
    alignItems: "center",
    gap: 4,
  },

  changeText: {
    color: "#2E7D32",
    fontWeight: "600",
    fontSize: 12,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },

  modal: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    maxHeight: "70%",
  },

  modalTitle: {
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 12,
  },

  addressItem: {
    flexDirection: "row",
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#F7F9F8",
    marginBottom: 10,
    alignItems: "center",
  },

  closeBtn: {
    backgroundColor: "#2E7D32",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
});