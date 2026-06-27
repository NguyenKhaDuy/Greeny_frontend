import React, { useState, useCallback } from "react";
import {
  SafeAreaView,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Text,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

import NotificationHeader from "../Components/Notification/NotificationHeader";
import NotificationItem from "../Components/Notification/NotificationItem";

export default function NotificationScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem("token");

      const res = await axios.get(
        "http://10.0.2.2:8080/api/user/notifications",
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        },
      );

      const notifications = (res.data || []).map((item) => ({
        id: item.notificationId,
        notificationUserId: item.notificationUserId,
        title: item.title,
        message: item.messageText,
        type: item.type,
        data: item.data,
        date: item.createdAt,
        read: item.isRead ?? false,
      }));

      setData(notifications);
    } catch (err) {
      console.log(
        "GET NOTIFICATIONS ERROR:",
        err?.response?.data || err.message,
      );
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchNotifications();
    }, []),
  );

  const markAsRead = (id) => {
    setData((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              read: true,
            }
          : item,
      ),
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#2E7D32" style={{ flex: 1 }} />
      </SafeAreaView>
    );
  }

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
              if (!item.read) {
                markAsRead(item.id);
              }

              navigation.navigate("NotificationDetail", {
                item,
              });
            }}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Không có thông báo.</Text>
        }
        contentContainerStyle={{
          padding: 16,
          flexGrow: 1,
        }}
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

  empty: {
    textAlign: "center",
    marginTop: 80,
    color: "#999",
    fontSize: 16,
  },
});
