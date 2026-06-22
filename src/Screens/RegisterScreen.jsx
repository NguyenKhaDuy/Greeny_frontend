import React from "react";
import { SafeAreaView, ScrollView, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import RegisterLogo from "../Components/Register/RegisterLogo";
import RegisterForm from "../Components/Register/RegisterForm";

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
          <RegisterLogo />

          <RegisterForm navigation={navigation} />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  wrapper: {
    flex: 1,
  },

  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 30,
  },
});
