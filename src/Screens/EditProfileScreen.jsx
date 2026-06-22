import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Toast from "../Components/Common/Toast";
import * as ImagePicker from "expo-image-picker";

export default function EditProfileScreen({ navigation, route }) {
  const user = route?.params?.user;

  const [fullName, setFullName] = useState(user?.fullName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [loading, setLoading] = useState(false);
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarBase64, setAvatarBase64] = useState(user?.avatar || "");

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

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setAvatarFile(result.assets[0]);
    }
  };

  const updateProfile = async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem("token");

      const formData = new FormData();

      if (avatarFile) {
        formData.append("avatarFile", {
          uri: avatarFile.uri,
          name: "avatar.jpg",
          type: avatarFile.mimeType || "image/jpeg",
        });
      }

      const res = await axios.put(
        "http://10.0.2.2:8080/api/user/profile",
        formData,
        {
          params: {
            fullName,
            email,
            phone,
          },
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
            "Content-Type": "multipart/form-data",
          },
        },
      );

      showToast("Cập nhật thành công", "success");
    } catch (err) {
      console.log(err.response?.data || err.message);
      showToast("Cập nhật thất bại", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={["#1B5E20", "#43A047", "#66BB6A"]}
        style={styles.header}
      >
        <View style={styles.topRow}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
          >
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Edit Profile</Text>

          <View style={{ width: 40 }} />
        </View>

        <Text style={styles.headerSub}>Update your personal information</Text>

        <View style={styles.avatarWrapper}>
          <View style={styles.avatarCard}>
            <Image
              source={
                avatarFile
                  ? { uri: avatarFile.uri }
                  : avatarBase64
                    ? {
                        uri: avatarBase64.startsWith("data:image")
                          ? avatarBase64
                          : `data:image/jpeg;base64,${avatarBase64}`,
                      }
                    : { uri: "https://i.pravatar.cc/200" }
              }
              style={styles.avatar}
            />

            <TouchableOpacity style={styles.cameraBtn} onPress={pickImage}>
              <Ionicons name="camera" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.formCard}>
        <Input label="Full Name" value={fullName} onChangeText={setFullName} />
        <Input label="Email" value={email} onChangeText={setEmail} />
        <Input label="Phone" value={phone} onChangeText={setPhone} />
      </View>

      <TouchableOpacity
        style={styles.saveBtn}
        onPress={updateProfile}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.saveText}>Save Changes</Text>
        )}
      </TouchableOpacity>

      {/* TOAST */}
      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
      />
    </ScrollView>
  );
}

const Input = ({ label, value, onChangeText }) => (
  <View style={styles.inputBox}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      style={styles.input}
      placeholder={label}
      placeholderTextColor="#aaa"
    />
  </View>
);

/* STYLE */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
  },

  /* HEADER */
  header: {
    paddingTop: 60,
    paddingBottom: 85,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
  },

  headerSub: {
    color: "#E8F5E9",
    marginTop: 6,
    fontSize: 13,
    textAlign: "center",
  },

  /* AVATAR */
  avatarWrapper: {
    alignItems: "center",
    marginTop: 20,
  },

  avatarCard: {
    backgroundColor: "#fff",
    padding: 6,
    borderRadius: 70,
    elevation: 6,
  },

  avatar: {
    width: 95,
    height: 95,
    borderRadius: 47,
  },

  cameraBtn: {
    position: "absolute",
    right: 2,
    bottom: 2,
    backgroundColor: "#2E7D32",
    padding: 7,
    borderRadius: 18,
  },

  /* FORM */
  formCard: {
    marginTop: 60,
    marginHorizontal: 16,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    elevation: 3,
  },

  inputBox: {
    marginBottom: 14,
  },

  label: {
    fontSize: 12,
    color: "#666",
    marginBottom: 6,
  },

  input: {
    backgroundColor: "#F7F7F7",
    padding: 12,
    borderRadius: 12,
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#eee",
  },

  /* SAVE */
  saveBtn: {
    margin: 16,
    backgroundColor: "#2E7D32",
    padding: 15,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 20,
  },

  saveText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
});
