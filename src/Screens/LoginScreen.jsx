import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  Dimensions,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import logo from "../../assets/Greeny_logo.png";

const { width } = Dimensions.get("window");

export default function LoginScreen({ navigation }) {
  return (
    <LinearGradient
      colors={["#F7FDF7", "#FFFFFF", "#F1F8F1"]}
      style={styles.container}
    >
      <SafeAreaView style={styles.wrapper}>
        {/* ===== LOGO ===== */}
        <View style={styles.logoBox}>
          <Image source={logo} style={styles.logo} />
        </View>

        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Login to continue to Greeny 🌿</Text>

        {/* ===== FORM ===== */}
        <View style={styles.form}>
          <TextInput
            placeholder="Email"
            placeholderTextColor="#888"
            style={styles.input}
          />

          <TextInput
            placeholder="Password"
            placeholderTextColor="#888"
            secureTextEntry
            style={styles.input}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              navigation.reset({
                index: 0,
                routes: [{ name: "MainApp" }],
              })
            }
          >
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.forgot}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        {/* ===== FOOTER ===== */}
        <View style={styles.footer}>
          <Text style={{ color: "#444" }}>Don't have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate("Register")}>
            <Text style={styles.signup}> Sign Up</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

// ================= STYLES =================
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  wrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  logo: {
    width: 300,
    height: 300,
    resizeMode: "contain",
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1B1B1B",
  },

  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 6,
    marginBottom: 30,
  },

  // ===== FORM =====
  form: {
    width: "100%",
  },

  input: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,

    borderWidth: 1,
    borderColor: "#E8F5E9",

    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },

  button: {
    backgroundColor: "#2E7D32",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,

    shadowColor: "#2E7D32",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },

  forgot: {
    textAlign: "center",
    marginTop: 15,
    color: "#2E7D32",
    fontWeight: "500",
  },

  footer: {
    flexDirection: "row",
    marginTop: 30,
  },

  signup: {
    color: "#2E7D32",
    fontWeight: "700",
  },
});
