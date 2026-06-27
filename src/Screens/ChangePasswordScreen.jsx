import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "../Components/Common/Toast";

/* ✅ MOVE OUTSIDE => FIX FOCUS ISSUE */
const PasswordInput = ({
  label,
  value,
  onChangeText,
  secure,
  onToggle,
  placeholder,
}) => {
  return (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputWrapper}>
        <Ionicons
          name="lock-closed-outline"
          size={20}
          color="#8B8B8B"
          style={{ marginHorizontal: 15 }}
        />

        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#A0A0A0"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={!secure}
        />

        <TouchableOpacity onPress={onToggle}>
          <Ionicons
            name={secure ? "eye-outline" : "eye-off-outline"}
            size={22}
            color="#777"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default function ChangePasswordScreen() {
  const navigation = useNavigation();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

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

  const handleUpdatePassword = async () => {
    try {
      if (!currentPassword || !newPassword || !confirmPassword) {
        return showToast("Please fill all fields.", "error");
      }

      if (newPassword.length < 6) {
        return showToast("Password must be at least 6 characters.", "error");
      }

      if (newPassword !== confirmPassword) {
        return showToast("Passwords do not match.", "error");
      }

      const token = await AsyncStorage.getItem("token");

      if (!token) {
        return showToast("Unauthorized. Please login again.", "error");
      }

      const response = await fetch("http://10.0.2.2:8080/api/user/password", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        return showToast(data.message || "Update password failed", "error");
      }

      showToast("Password updated successfully!", "success");

      // clear input
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      // logout after change password
      setTimeout(async () => {
        await AsyncStorage.removeItem("token");
        navigation.replace("Login");
      }, 1500);
    } catch (error) {
      console.log(error);
      showToast("Something went wrong", "error");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="chevron-back" size={25} color="#111827" />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Change Password</Text>

            <View style={{ width: 40 }} />
          </View>

          {/* Icon */}
          <View style={styles.iconContainer}>
            <View style={styles.iconCircle}>
              <Ionicons
                name="shield-checkmark-outline"
                size={55}
                color="#2E7D32"
              />
            </View>
          </View>

          <Text style={styles.title}>Update your password</Text>

          <Text style={styles.subtitle}>
            Create a strong password to keep your account secure.
          </Text>

          {/* Inputs */}
          <PasswordInput
            label="Current Password"
            placeholder="Enter current password"
            value={currentPassword}
            onChangeText={setCurrentPassword}
            secure={showCurrent}
            onToggle={() => setShowCurrent(!showCurrent)}
          />

          <PasswordInput
            label="New Password"
            placeholder="Enter new password"
            value={newPassword}
            onChangeText={setNewPassword}
            secure={showNew}
            onToggle={() => setShowNew(!showNew)}
          />

          <PasswordInput
            label="Confirm Password"
            placeholder="Re-enter new password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secure={showConfirm}
            onToggle={() => setShowConfirm(!showConfirm)}
          />

          {/* Tips */}
          <View style={styles.tipCard}>
            <Ionicons
              name="information-circle-outline"
              size={20}
              color="#2E7D32"
            />
            <Text style={styles.tipText}>
              Password should contain at least 6 characters including letters
              and numbers.
            </Text>
          </View>

          {/* Button */}
          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.8}
            onPress={handleUpdatePassword}
          >
            <Text style={styles.buttonText}>Update Password</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      <Toast
        visible={toast.visible}
        message={toast.message}
        type={toast.type}
      />
    </SafeAreaView>
  );
}

/* STYLES */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },
  content: {
    padding: 22,
    paddingBottom: 50,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 35,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },
  headerTitle: {
    fontSize: 21,
    fontWeight: "700",
    color: "#111827",
  },
  iconContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#EAF2FF",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 27,
    fontWeight: "700",
    textAlign: "center",
    color: "#111827",
  },
  subtitle: {
    fontSize: 15,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 35,
    lineHeight: 23,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 8,
    fontWeight: "600",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingRight: 18,
    height: 58,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#111827",
  },
  tipCard: {
    flexDirection: "row",
    backgroundColor: "#EEF5FF",
    borderRadius: 15,
    padding: 15,
    marginTop: 10,
    marginBottom: 35,
  },
  tipText: {
    flex: 1,
    marginLeft: 10,
    color: "#2E7D32",
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    backgroundColor: "#2E7D32",
    height: 58,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
});
