import React, { useState } from "react";
import { SafeAreaView, FlatList, StyleSheet } from "react-native";

import { initialData } from "../Components/Notification/notifications.data";
import NotificationHeader from "../Components/Notification/NotificationHeader";
import NotificationItem from "../Components/Notification/NotificationItem";

export default function NotificationScreen({ navigation }) {
  const [data, setData] = useState(initialData);

  const markAsRead = (id) => {
    setData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item)),
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <NotificationHeader navigation={navigation} />

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NotificationItem
            item={item}
            onPress={() => {
              markAsRead(item.id);
              navigation.navigate("NotificationDetail", { item });
            }}
          />
        )}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7FB",
  },
});
