import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

import AIHeader from "../Components/GreenyAi/AIHeader";
import ChatList from "../Components/GreenyAi/ChatList";
import ChatInput from "../Components/GreenyAi/ChatInput";

const TAB_HEIGHT = 110;

export default function GreenyAI() {
  const tabBarHeight = useBottomTabBarHeight();

  const [messages, setMessages] = useState([
    {
      id: "1",
      role: "ai",
      text: "Hello 👋 I'm Greeny AI. Ask me about healthy food, nutrition or recipes!",
    },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = {
      id: Date.now().toString(),
      role: "user",
      text: input,
    };

    const aiMsg = {
      id: (Date.now() + 1).toString(),
      role: "ai",
      text: "🥗 Got it! I can suggest healthy meals for you.",
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInput("");
  };

  return (
    <View style={styles.container}>
      <AIHeader />

      <ChatList messages={messages} tabHeight={TAB_HEIGHT + tabBarHeight} />

      <ChatInput input={input} setInput={setInput} onSend={sendMessage} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F6F4",
  },
});
