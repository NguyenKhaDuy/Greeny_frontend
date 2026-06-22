import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Alert,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import React, { useState, useEffect, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "../Components/Common/Toast";

export default function AddressScreen() {
  const navigation = useNavigation();

  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [deleteModal, setDeleteModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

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

  const getType = (type) => {
    switch (type) {
      case 0:
        return {
          title: "Home",
          icon: "home",
          color: "#4CAF50",
        };

      case 1:
        return {
          title: "Office",
          icon: "briefcase",
          color: "#1976D2",
        };

      default:
        return {
          title: "Other",
          icon: "map-marker",
          color: "#FF9800",
        };
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchAddresses();
    }, []),
  );

  const fetchAddresses = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      const response = await fetch("http://10.0.2.2:8080/api/user/addresses", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (response.ok) {
        setAddresses(data);
      } else {
        console.log(data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteAddress = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      const response = await fetch(
        `http://10.0.2.2:8080/api/user/addresses/${selectedId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );

      if (response.ok) {
        showToast("Xóa địa chỉ thành công", "success");
        fetchAddresses();
      } else {
        showToast("Xóa địa chỉ thất bại", "error");
      }
    } catch (e) {
      console.log(e);
    }

    setDeleteModal(false);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ textAlign: "center", marginTop: 50 }}>Loading...</Text>
      </SafeAreaView>
    );
  }

  const renderItem = ({ item }) => {
    const type = getType(item.type);

    return (
      <View style={styles.card}>
        <View style={styles.topRow}>
          <View style={styles.typeBox}>
            <MaterialCommunityIcons
              name={type.icon}
              size={18}
              color={type.color}
            />

            <Text
              style={[
                styles.typeText,
                {
                  color: type.color,
                },
              ]}
            >
              {type.title}
            </Text>
          </View>

          {item.isDefault && (
            <View style={styles.defaultBadge}>
              <Text style={styles.defaultText}>DEFAULT</Text>
            </View>
          )}
        </View>

        <Text style={styles.name}>{item.receiverName}</Text>

        <View style={styles.infoRow}>
          <Ionicons name="call-outline" size={18} color="#666" />
          <Text style={styles.info}>{item.receiverPhone}</Text>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={18} color="#666" />
          <Text style={styles.address}>{item.fullAddress}</Text>
        </View>

        <View style={styles.bottom}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => {
              navigation.navigate("AddAddress", {
                address: item,
              });
            }}
          >
            <Ionicons name="create-outline" size={18} color="#2E7D32" />
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => {
              setSelectedId(item.addressId);
              setDeleteModal(true);
            }}
          >
            <Ionicons name="trash-outline" size={18} color="#E53935" />
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView edges={["top"]} style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={22} color="#222" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>My Address</Text>

        <TouchableOpacity
          style={styles.addButton}
          activeOpacity={0.7}
          onPress={() => navigation.navigate("AddAddress")}
        >
          <Ionicons name="add" size={22} color="#2E7D32" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={addresses}
        keyExtractor={(item) => item.addressId}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 120,
        }}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <Ionicons name="location-outline" size={80} color="#CCC" />

            <Text style={styles.emptyTitle}>No Address</Text>

            <Text style={styles.emptySub}>
              Add your first shipping address.
            </Text>
          </View>
        )}
      />
      {/* TOAST */}
      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
      />
      <Modal transparent visible={deleteModal} animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Ionicons name="trash" size={55} color="#E53935" />

            <Text style={styles.modalTitle}>Xóa địa chỉ?</Text>

            <Text style={styles.modalMessage}>
              Bạn có chắc muốn xóa địa chỉ này?
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setDeleteModal(false)}
              >
                <Text>Hủy</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={deleteAddress}
              >
                <Text style={{ color: "#fff", fontWeight: "700" }}>Xóa</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
  },

  header: {
    height: 60,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,

    borderBottomWidth: 1,
    borderBottomColor: "#ECECEC",
  },

  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#222",
  },

  addButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 4,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  typeBox: {
    flexDirection: "row",
    alignItems: "center",
  },

  typeText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: "700",
  },

  defaultBadge: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  defaultText: {
    color: "#2E7D32",
    fontWeight: "700",
    fontSize: 11,
  },

  name: {
    marginTop: 15,
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
  },

  infoRow: {
    flexDirection: "row",
    marginTop: 14,
    alignItems: "flex-start",
  },

  info: {
    marginLeft: 10,
    color: "#555",
    fontSize: 15,
  },

  address: {
    marginLeft: 10,
    flex: 1,
    color: "#555",
    lineHeight: 22,
    fontSize: 15,
  },

  bottom: {
    marginTop: 18,
    borderTopWidth: 1,
    borderTopColor: "#EEE",
    paddingTop: 14,
    flexDirection: "row",
    justifyContent: "flex-end",
  },

  editButton: {
    flexDirection: "row",
    alignItems: "center",
  },

  editText: {
    marginLeft: 6,
    color: "#2E7D32",
    fontWeight: "700",
    fontSize: 15,
  },

  fab: {
    position: "absolute",
    right: 25,
    bottom: 35,

    width: 62,
    height: 62,
    borderRadius: 31,

    backgroundColor: "#2E7D32",

    justifyContent: "center",
    alignItems: "center",

    elevation: 8,
  },

  empty: {
    marginTop: 120,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyTitle: {
    marginTop: 20,
    fontSize: 22,
    fontWeight: "700",
    color: "#333",
  },

  emptySub: {
    marginTop: 8,
    color: "#888",
    fontSize: 15,
  },

  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 20,
  },

  deleteText: {
    marginLeft: 6,
    color: "#E53935",
    fontWeight: "700",
    fontSize: 15,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },

  modal: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
  },

  modalTitle: {
    marginTop: 15,
    fontSize: 22,
    fontWeight: "700",
  },

  modalMessage: {
    marginTop: 10,
    textAlign: "center",
    color: "#666",
    lineHeight: 22,
  },

  modalButtons: {
    flexDirection: "row",
    marginTop: 30,
  },

  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: "#eee",
    alignItems: "center",
    marginRight: 10,
  },

  deleteBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: "#E53935",
    alignItems: "center",
  },
});
