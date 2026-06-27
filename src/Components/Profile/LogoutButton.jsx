import React, { useContext } from "react";
import { Pressable, Text, StyleSheet, Alert } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

import AuthContext from "../../Contexts/AuthContext ";
import { useNavigation } from "@react-navigation/native";


export default function LogoutButton() {
  const { setHasToken } = useContext(AuthContext);
   const navigation = useNavigation();

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("token");
      navigation.navigate("Login");
      setHasToken(false);
    } catch (e) {
      Alert.alert("Error", "Logout failed");
    }
  };

  return (
    <Pressable style={styles.btn} onPress={handleLogout}>
      <Ionicons name="log-out-outline" size={20} color="#fff" />

      <Text style={styles.text}>Logout</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    margin: 16,
    backgroundColor: "#D32F2F",
    padding: 14,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  text: {
    color: "#fff",
    marginLeft: 8,
    fontWeight: "700",
  },
});
