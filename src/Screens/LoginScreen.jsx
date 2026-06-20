import React from "react";
import { View, StyleSheet, SafeAreaView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import Logo from "../Components/Login/Logo";
import LoginForm from "../Components/Login/LoginForm";

export default function LoginScreen({ navigation }) {
  return (
    <LinearGradient
      colors={["#F7FDF7", "#FFFFFF", "#F1F8F1"]}
      style={styles.container}
    >
      <SafeAreaView style={styles.wrapper}>
        <Logo />
        <LoginForm navigation={navigation} />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  wrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
});
