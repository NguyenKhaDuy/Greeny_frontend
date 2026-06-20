import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import logo from "../../../assets/Greeny_logo.png";

export default function LogoSlide({ item }) {
  return (
    <View style={styles.container}>
      {/* VERY SOFT BACKGROUND ONLY (NO STRONG GREEN) */}
      <View style={styles.bgSoft} />

      {/* FOCUS LIGHT BEHIND LOGO */}
      <View style={styles.lightSpot} />

      {/* LOGO HERO */}
      <View style={styles.logoWrapper}>
        <Image source={logo} style={styles.logo} />
      </View>

      {/* TEXT */}
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle}>{item.subtitle}</Text>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },

  bgSoft: {
    position: "absolute",
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: "rgba(0,0,0,0.25)", // dark overlay giúp logo nổi
  },

  lightSpot: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(255,255,255,0.08)",
  },

  logoWrapper: {
    width: 210,
    height: 210,
    borderRadius: 60,
    backgroundColor: "rgba(255,255,255,0.95)",

    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 25,
    shadowOffset: { width: 0, height: 12 },
    elevation: 12,
  },

  logo: {
    width: 150,
    height: 150,
    resizeMode: "contain",
  },

  title: {
    fontSize: 44,
    fontWeight: "900",
    color: "#FFFFFF",
    marginTop: 28,
    letterSpacing: 2,
    textShadowColor: "rgba(0,0,0,0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },

  subtitle: {
    fontSize: 15,
    color: "rgba(255,255,255,0.9)",
    textAlign: "center",
    marginTop: 10,
    paddingHorizontal: 30,
    lineHeight: 22,
  },
});