import React, { useState, useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

import LoginButton from "./LoginButton";
import LoginInput from "./LoginInput";
import AsyncStorage from "@react-native-async-storage/async-storage";
import AuthContext from "../../Contexts/AuthContext ";

export default function LoginForm({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { setHasToken } = useContext(AuthContext);

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await fetch("http://10.0.2.2:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      console.log("LOGIN SUCCESS:", data);
      await AsyncStorage.multiSet([
        ["token", data.token],
        ["user", JSON.stringify(data)],
      ]);
      setHasToken(true);
      navigation.navigate("MainApp");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.form}>
      <LoginInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <LoginInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <LoginButton
        title={loading ? "Logging in..." : "Login"}
        onPress={handleLogin}
      />

      <TouchableOpacity>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={{ color: "#444" }}>Don't have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Register")}>
          <Text style={styles.signup}> Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { width: "100%" },

  forgot: {
    textAlign: "center",
    marginTop: 15,
    color: "#2E7D32",
    fontWeight: "500",
  },

  footer: {
    flexDirection: "row",
    marginTop: 30,
    justifyContent: "center",
  },

  signup: {
    color: "#2E7D32",
    fontWeight: "700",
  },

  error: {
    color: "red",
    textAlign: "center",
    marginBottom: 10,
  },
});
