import React, { useCallback, useState } from "react";
import { ScrollView, ActivityIndicator, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useFocusEffect } from "@react-navigation/native";

import ProfileHeader from "../Components/Profile/ProfileHeader";
import ProfileStats from "../Components/Profile/ProfileStats";
import ProfileMenu from "../Components/Profile/ProfileMenu";
import LogoutButton from "../Components/Profile/LogoutButton";

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem("token");

      const res = await axios.get("http://10.0.2.2:8080/api/user/profile", {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      setUser(res.data);
    } catch (err) {
      console.log("Profile error:", err.message);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchProfile();
    }, []),
  );

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center" }}>
        <ActivityIndicator size="large" color="#2E7D32" />
      </View>
    );
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F4F6F8" }}
      showsVerticalScrollIndicator={false}
    >
      <ProfileHeader user={user} />
      <ProfileStats user={user} />
      <ProfileMenu user={user} />
      <LogoutButton navigation={navigation} />
    </ScrollView>
  );
}
