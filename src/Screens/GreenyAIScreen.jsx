import React, { useState } from "react";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

import AIHeader from "../Components/GreenyAi/AIHeader";
import ChatList from "../Components/GreenyAi/ChatList";
import ChatInput from "../Components/GreenyAi/ChatInput";
import ChatHistoryPanel from "../Components/GreenyAi/ChatHistoryPanel";

const TAB_HEIGHT = 110;

export default function GreenyAI() {
  const tabBarHeight = useBottomTabBarHeight();

  // ================= STATES =================
  const [histories, setHistories] = useState([
    {
      id: "1",
      title: "Healthy breakfast ideas",
      lastMessage: "🥗 Try oatmeal with banana and chia seeds for energy!",
      messages: [
        { id: "1", role: "user", text: "What should I eat for breakfast?" },
        {
          id: "2",
          role: "ai",
          text: "🥗 Try oatmeal with banana and chia seeds!",
        },
      ],
    },
    {
      id: "2",
      title: "Weight loss meal plan",
      lastMessage: "🔥 Focus on high protein + low carb meals daily.",
      messages: [
        { id: "1", role: "user", text: "Help me lose weight" },
        {
          id: "2",
          role: "ai",
          text: "🔥 Focus on high protein + low carb meals.",
        },
      ],
    },
    {
      id: "3",
      title: "Vegetarian recipes",
      lastMessage: "🥦 You can try tofu stir-fry with vegetables.",
      messages: [
        { id: "1", role: "user", text: "Give me vegetarian ideas" },
        { id: "2", role: "ai", text: "🥦 Try tofu stir-fry with vegetables." },
      ],
    },
    {
      id: "4",
      title: "Healthy snacks",
      lastMessage: "🍎 Apples, nuts, yogurt are great snack options.",
      messages: [
        { id: "1", role: "user", text: "Healthy snacks?" },
        {
          id: "2",
          role: "ai",
          text: "🍎 Apples, nuts, yogurt are good choices.",
        },
      ],
    },
  ]);
  const [currentSessionId, setCurrentSessionId] = useState(null);
  const [showHistory, setShowHistory] = useState(false);

  const [messages, setMessages] = useState([
    {
      id: "1",
      role: "ai",
      text: "Hello 👋 I'm Greeny AI. Ask me about healthy food, nutrition or recipes!",
    },
  ]);

  const [input, setInput] = useState("");

  // ================= SEND MESSAGE =================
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

    const newMessages = [...messages, userMsg, aiMsg];

    setMessages(newMessages);
    setInput("");

    setHistories((prev) => {
      const existing = prev.find((h) => h.id === currentSessionId);

      // update session cũ
      if (existing) {
        return prev.map((h) =>
          h.id === currentSessionId
            ? {
                ...h,
                messages: newMessages,
                lastMessage: aiMsg.text,
              }
            : h,
        );
      }

      // tạo session mới
      const newSession = {
        id: Date.now().toString(),
        title: userMsg.text.slice(0, 25),
        lastMessage: aiMsg.text,
        messages: newMessages,
      };

      setCurrentSessionId(newSession.id);
      return [newSession, ...prev];
    });
  };

  // ================= HISTORY ACTIONS =================
  const openHistory = (item) => {
    setMessages(item.messages);
    setCurrentSessionId(item.id);
    setShowHistory(false);
  };

  const deleteHistory = (id) => {
    setHistories((prev) => prev.filter((h) => h.id !== id));

    if (currentSessionId === id) {
      setMessages([
        {
          id: "1",
          role: "ai",
          text: "Hello 👋 I'm Greeny AI. Ask me about healthy food, nutrition or recipes!",
        },
      ]);
      setCurrentSessionId(null);
    }
  };

  const clearAllHistory = () => {
    setHistories([]);
    setCurrentSessionId(null);
    setMessages([
      {
        id: "1",
        role: "ai",
        text: "Hello 👋 I'm Greeny AI. Ask me about healthy food, nutrition or recipes!",
      },
    ]);
  };

  // ================= UI =================
  return (
    <View style={styles.container}>
      <AIHeader />

      {/* HISTORY BUTTON */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => setShowHistory(true)}>
          <Text style={styles.historyBtn}>History</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={clearAllHistory}>
          <Text style={styles.clearBtn}>Clear</Text>
        </TouchableOpacity>
      </View>

      {/* CHAT */}
      <ChatList messages={messages} tabHeight={TAB_HEIGHT + tabBarHeight} />

      <ChatInput input={input} setInput={setInput} onSend={sendMessage} />

      {/* HISTORY PANEL OVERLAY */}
      {showHistory && (
        <View style={styles.overlay}>
          <ChatHistoryPanel
            histories={histories}
            onSelect={openHistory}
            onDelete={deleteHistory}
            onClearAll={clearAllHistory}
          />

          {/* BACKDROP */}
          <TouchableOpacity
            style={styles.backdrop}
            onPress={() => setShowHistory(false)}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F6F4",
  },

  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 6,
  },

  historyBtn: {
    color: "#2E7D32",
    fontWeight: "800",
    fontSize: 13,
  },

  clearBtn: {
    color: "#E53935",
    fontWeight: "800",
    fontSize: 13,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: "row",
  },

  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
});