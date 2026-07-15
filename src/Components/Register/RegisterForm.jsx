import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import axios from "axios";

import RegisterInput from "./RegisterInput";
import RegisterButton from "./RegisterButton";
import AppMessage from "../Common/AppMessage";

export default function RegisterForm({ navigation }) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [dialog, setDialog] = useState({
    visible: false,
    title: "",
    message: "",
    type: "success",
  });

  const [navigateToLogin, setNavigateToLogin] = useState(false);

  const showMessage = (title, message, type = "success", goToLogin = false) => {
    setNavigateToLogin(goToLogin);

    setDialog({
      visible: true,
      title,
      message,
      type,
    });
  };

  const handleRegister = async () => {
    if (!fullName || !email || !phone || !password || !confirmPassword) {
      showMessage("Thông báo", "Vui lòng nhập đầy đủ thông tin.", "info");
      return;
    }

    if (password !== confirmPassword) {
      showMessage("Lỗi", "Mật khẩu xác nhận không khớp.", "error");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://10.0.2.2:8080/api/auth/register",
        {
          email,
          password,
          fullName,
          title: "Customer",
          phone,
          avatar: "",
        },
      );

      showMessage(
        "Thành công",
        response.data?.message || "Đăng ký thành công.",
        "success",
        true,
      );
    } catch (error) {
      console.log(error.response?.data);

      showMessage(
        "Đăng ký thất bại",
        error.response?.data?.message || "Có lỗi xảy ra.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <View style={styles.form}>
        <RegisterInput
          placeholder="Full name"
          value={fullName}
          onChangeText={setFullName}
          keyboardType="full-name"
          autoCapitalize="none"
        />

        <RegisterInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <RegisterInput
          placeholder="Phone"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

        <RegisterInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <RegisterInput
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        <RegisterButton
          title="Register"
          loading={loading}
          onPress={handleRegister}
        />

        <View style={styles.footer}>
          <Text style={{ color: "#444" }}>Already have an account?</Text>

          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.login}> Login</Text>
          </TouchableOpacity>
        </View>
      </View>

      <AppMessage
        visible={dialog.visible}
        title={dialog.title}
        message={dialog.message}
        type={dialog.type}
        onClose={() => {
          setDialog((prev) => ({
            ...prev,
            visible: false,
          }));

          if (navigateToLogin) {
            setNavigateToLogin(false);
            navigation.replace("Login");
          }
        }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  form: {
    width: "100%",
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },

  login: {
    color: "#2E7D32",
    fontWeight: "700",
  },
});
