import React from "react";
import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import MenuItem from "./MenuItem";

export default function ProfileMenu({ user }) {
  const navigation = useNavigation();

  return (
    <View style={{ paddingHorizontal: 16, marginTop: 20 }}>
      <MenuItem
        icon="person-outline"
        title="Edit Profile"
        onPress={() => navigation.navigate("EditProfile", { user })}
      />

      <MenuItem
        icon="location-outline"
        title="Address"
        onPress={() => navigation.navigate("Address", { user })}
      />
      <MenuItem
        icon="lock-closed-outline"
        title="Change password"
        onPress={() => navigation.navigate("ChangePassword")}
      />

      <MenuItem icon="notifications-outline" title="Notifications" />
      <MenuItem icon="shield-checkmark-outline" title="Privacy" />

      {/* <View style={{ marginTop: 20 }} /> */}

      <MenuItem icon="help-circle-outline" title="Help Center" />
      <MenuItem icon="settings-outline" title="Settings" />
    </View>
  );
}
