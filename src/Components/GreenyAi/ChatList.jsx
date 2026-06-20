import React from "react";
import { FlatList, View, StyleSheet } from "react-native";
import ChatBubble from "./ChatBubble";

export default function ChatList({ messages, tabHeight }) {
  return (
    <FlatList
      data={messages}
      keyExtractor={(item) => item.id}
      contentContainerStyle={[
        styles.container,
        { paddingBottom: tabHeight + 40 },
      ]}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => <ChatBubble item={item} />}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
});
