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
  ScrollView,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import logo from "../../assets/Greeny_logo.png";

const { width } = Dimensions.get("window");

export default function RegisterScreen({ navigation }) {
  return (
    <LinearGradient
      colors={["#F7FDF7", "#FFFFFF", "#F1F8F1"]}
      style={styles.container}
    >
      <SafeAreaView style={styles.wrapper}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {/* ===== LOGO ===== */}
          <View style={styles.logoBox}>
            <Image source={logo} style={styles.logo} />
          </View>

          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>
            Join Greeny and explore fresh plants 🌿
          </Text>

          {/* ===== FORM ===== */}
          <View style={styles.form}>
            <TextInput
              placeholder="Full Name"
              placeholderTextColor="#888"
              style={styles.input}
            />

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

            <TextInput
              placeholder="Confirm Password"
              placeholderTextColor="#888"
              secureTextEntry
              style={styles.input}
            />

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Register</Text>
            </TouchableOpacity>
          </View>

          {/* ===== FOOTER ===== */}
          <View style={styles.footer}>
            <Text style={{ color: "#444" }}>Already have an account?</Text>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.login}> Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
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
  },

  scroll: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 30,
  },

  // ===== LOGO =====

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
    marginBottom: 25,
    textAlign: "center",
  },

  // ===== FORM =====
  form: {
    width: "100%",
  },

  input: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,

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

  footer: {
    flexDirection: "row",
    marginTop: 25,
  },

  login: {
    color: "#2E7D32",
    fontWeight: "700",
  },
});
