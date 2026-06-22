import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Switch,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "../Components/Common/Toast";
import { useRoute } from "@react-navigation/native";

export default function AddAddressScreen({ navigation }) {
  const [receiverName, setReceiverName] = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
  const [addressDetail, setAddressDetail] = useState("");
  const [provinceName, setProvinceName] = useState("");
  const [districtName, setDistrictName] = useState("");
  const [wardName, setWardName] = useState("");
  const route = useRoute();
  const address = route.params?.address;
  const isEdit = !!address;

  useEffect(() => {
    if (address) {
      setReceiverName(address.receiverName);
      setReceiverPhone(address.receiverPhone);
      setAddressDetail(address.addressDetail);
      setProvinceName(address.provinceName);
      setDistrictName(address.districtName);
      setWardName(address.wardName);
      setType(address.type);
      setIsDefault(address.isDefault);
    }
  }, [address]);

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

  const [type, setType] = useState(0);
  const [isDefault, setIsDefault] = useState(false);

  const validate = async () => {
    if (!receiverName.trim())
      return Alert.alert("Thông báo", "Nhập họ tên người nhận");

    if (!receiverPhone.trim())
      return Alert.alert("Thông báo", "Nhập số điện thoại");

    if (receiverPhone.length < 10)
      return Alert.alert("Thông báo", "Số điện thoại không hợp lệ");

    if (!provinceName.trim())
      return Alert.alert("Thông báo", "Nhập tỉnh/thành");

    if (!districtName.trim())
      return Alert.alert("Thông báo", "Nhập quận/huyện");

    if (!wardName.trim()) return Alert.alert("Thông báo", "Nhập phường/xã");

    if (!addressDetail.trim()) return Alert.alert("Thông báo", "Nhập địa chỉ");

    const body = {
      receiverName,
      receiverPhone,
      addressDetail,
      wardName,
      districtName,
      provinceName,
      type,
      isDefault,
    };

    const token = await AsyncStorage.getItem("token");

    if (isEdit) {
      await axios.put(
        `http://10.0.2.2:8080/api/user/addresses/${address.addressId}`,
        body,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );

      showToast("Cập nhật địa chỉ thành công", "success");
    } else {
      try {
        const token = await AsyncStorage.getItem("token");

        const response = await axios.post(
          "http://10.0.2.2:8080/api/user/addresses",
          body,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          },
        );

        showToast("Thêm địa chỉ thành công", "success");

        //   console.log(response.data);

        navigation.goBack();
      } catch (error) {
        console.log(error.response?.data || error);
        showToast("Thêm địa chỉ thất bại", "error");
      }
    }

    setTimeout(() => {
      navigation.goBack();
    }, 1200);
  };

  const AddressType = ({ title, value, icon }) => (
    <TouchableOpacity
      style={[styles.typeButton, type === value && styles.typeButtonActive]}
      onPress={() => setType(value)}
    >
      <Ionicons
        name={icon}
        size={18}
        color={type === value ? "#fff" : "#666"}
      />

      <Text
        style={[
          styles.typeText,
          type === value && {
            color: "#fff",
          },
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : null}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={26} color="#222" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            {isEdit ? "Cập nhật địa chỉ" : "Thêm địa chỉ"}
          </Text>

          <View style={{ width: 26 }} />
        </View>

        <ScrollView
          contentContainerStyle={{
            padding: 20,
            paddingBottom: 40,
          }}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.sectionTitle}>Thông tin người nhận</Text>

          <View style={styles.inputBox}>
            <Ionicons name="person-outline" size={20} color="#999" />

            <TextInput
              placeholder="Họ và tên"
              style={styles.input}
              value={receiverName}
              onChangeText={setReceiverName}
            />
          </View>

          <View style={styles.inputBox}>
            <Ionicons name="call-outline" size={20} color="#999" />

            <TextInput
              keyboardType="phone-pad"
              placeholder="Số điện thoại"
              style={styles.input}
              value={receiverPhone}
              onChangeText={setReceiverPhone}
            />
          </View>

          <Text style={styles.sectionTitle}>Địa chỉ</Text>

          <View style={styles.inputBox}>
            <Ionicons name="business-outline" size={20} color="#999" />

            <TextInput
              placeholder="Tỉnh / Thành phố"
              style={styles.input}
              value={provinceName}
              onChangeText={setProvinceName}
            />
          </View>

          <View style={styles.inputBox}>
            <Ionicons name="map-outline" size={20} color="#999" />

            <TextInput
              placeholder="Quận / Huyện"
              style={styles.input}
              value={districtName}
              onChangeText={setDistrictName}
            />
          </View>

          <View style={styles.inputBox}>
            <Ionicons name="location-outline" size={20} color="#999" />

            <TextInput
              placeholder="Phường / Xã"
              style={styles.input}
              value={wardName}
              onChangeText={setWardName}
            />
          </View>

          <View
            style={[
              styles.inputBox,
              {
                alignItems: "flex-start",
              },
            ]}
          >
            <Ionicons
              name="home-outline"
              size={20}
              color="#999"
              style={{ marginTop: 14 }}
            />

            <TextInput
              multiline
              placeholder="Số nhà, tên đường..."
              style={[
                styles.input,
                {
                  height: 100,
                  textAlignVertical: "top",
                },
              ]}
              value={addressDetail}
              onChangeText={setAddressDetail}
            />
          </View>

          <Text style={styles.sectionTitle}>Loại địa chỉ</Text>

          <View style={styles.typeContainer}>
            <AddressType title="Nhà" value={0} icon="home" />

            <AddressType title="Công ty" value={1} icon="business" />

            <AddressType title="Khác" value={2} icon="location" />
          </View>

          <View style={styles.defaultRow}>
            <View>
              <Text style={styles.defaultTitle}>Đặt làm địa chỉ mặc định</Text>

              <Text style={styles.defaultDesc}>
                Địa chỉ này sẽ được chọn mặc định khi đặt hàng.
              </Text>
            </View>

            <Switch value={isDefault} onValueChange={setIsDefault} />
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={validate}>
            <Text style={styles.saveText}>
              {isEdit ? "Cập nhật địa chỉ" : "Lưu địa chỉ"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
      {/* TOAST */}
      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#fff",
    elevation: 2,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#222",
  },

  sectionTitle: {
    marginTop: 18,
    marginBottom: 10,
    fontWeight: "700",
    color: "#333",
    fontSize: 16,
  },

  inputBox: {
    backgroundColor: "#fff",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 14,
    elevation: 2,
  },

  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 16,
    marginLeft: 12,
  },

  typeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  typeButton: {
    flex: 1,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    backgroundColor: "#fff",
  },

  typeButtonActive: {
    backgroundColor: "#2E7D32",
    borderColor: "#2E7D32",
  },

  typeText: {
    marginLeft: 6,
    fontWeight: "600",
    color: "#555",
  },

  defaultRow: {
    marginTop: 28,
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  defaultTitle: {
    fontWeight: "700",
    fontSize: 15,
    color: "#222",
  },

  defaultDesc: {
    color: "#888",
    marginTop: 5,
    width: 250,
    lineHeight: 18,
  },

  saveButton: {
    marginTop: 35,
    backgroundColor: "#2E7D32",
    borderRadius: 16,
    paddingVertical: 17,
    alignItems: "center",
    elevation: 5,
  },

  saveText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
});
