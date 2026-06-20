import React from "react";
import { ScrollView } from "react-native";

import ProfileHeader from "../Components/Profile/ProfileHeader";
import ProfileStats from "../Components/Profile/ProfileStats";
import ProfileMenu from "../Components/Profile/ProfileMenu";
import LogoutButton from "../Components/Profile/LogoutButton";

export default function ProfileScreen({ navigation }) {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F4F6F8" }}
      showsVerticalScrollIndicator={false}
    >
      <ProfileHeader />
      <ProfileStats />
      <ProfileMenu />
      <LogoutButton navigation={navigation} />
    </ScrollView>
  );
}
