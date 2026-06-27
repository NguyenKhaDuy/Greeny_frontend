import React, { useState, useEffect, useRef } from "react";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

import AIHeader from "../Components/GreenyAi/AIHeader";
import ChatList from "../Components/GreenyAi/ChatList";
import ChatInput from "../Components/GreenyAi/ChatInput";
import ChatHistoryPanel from "../Components/GreenyAi/ChatHistoryPanel";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import EventSource from "react-native-sse";

const TAB_HEIGHT = 110;

export default function GreenyAI() {
  const streamRef = useRef(null);
  const tabBarHeight = useBottomTabBarHeight();

  // ================= STATES =================
  const [histories, setHistories] = useState([]);
  const [currentSessionId, setCurrentSessionId] = useState(null);
  const [showHistory, setShowHistory] = useState(false);

  const [messages, setMessages] = useState([]);

  const [input, setInput] = useState("");

  // ================= SEND MESSAGE =================
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (loading) return;

    const message = input.trim();

    if (!message) return;

    const conversationId = currentSessionId;

    const userMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: message,
      createdAt: new Date().toISOString(),
    };

    const aiMessage = {
      id: conversationId,
      role: "ai",
      text: "",
      typing: true,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage, aiMessage]);

    setInput("");
    setLoading(true);

    try {
      await streamAiChat(message, conversationId);
    } catch (e) {
      setMessages((prev) =>
        prev.map((item) =>
          item.id === conversationId
            ? {
                ...item,
                typing: false,
                text: e.message,
              }
            : item,
        ),
      );
    } finally {
      setLoading(false);
    }
  };

  const streamAiChat = async (message, conversationId, assistantId) => {
    const token = await AsyncStorage.getItem("token");
    if (!token) {
      throw new Error("Ban chua dang nhap");
    }

    streamRef.current?.close();

    return new Promise((resolve, reject) => {
      let settled = false;

      const closeStream = () => {
        streamRef.current?.close();
        streamRef.current = null;
      };

      const finish = (callback, value) => {
        if (settled) {
          return;
        }
        settled = true;
        closeStream();
        callback(value);
      };

      const eventSource = new EventSource(
        `http://10.0.2.2:8080/api/ai/chat/stream`,
        {
          method: "POST",
          headers: {
            Accept: "text/event-stream",
            "Content-Type": "application/json",
            Authorization: token ? `Bearer ${token}` : "",
          },
          body: JSON.stringify({
            message,
            conversationId: conversationId || null,
          }),
          pollingInterval: 0,
          timeout: 130000,
        },
      );

      streamRef.current = eventSource;

      const processServerEvent = (nativeEvent) => {
        if (!nativeEvent?.data) {
          return false;
        }

        let event;
        try {
          event = JSON.parse(nativeEvent.data);
        } catch {
          return false;
        }

        if (event.type === "error") {
          finish(
            reject,
            new Error(event.error || "AI dang tam thoi khong phan hoi"),
          );
          return true;
        }

        handleAiStreamEvent(event, assistantId);

        if (event.type === "done") {
          fetchHistories(false);
          finish(resolve, event.response);
        }

        return true;
      };

      eventSource.addEventListener("status", processServerEvent);
      eventSource.addEventListener("metadata", processServerEvent);
      eventSource.addEventListener("chunk", processServerEvent);
      eventSource.addEventListener("done", processServerEvent);
      eventSource.addEventListener("error", (nativeEvent) => {
        if (processServerEvent(nativeEvent)) {
          return;
        }
        finish(
          reject,
          new Error(nativeEvent?.message || "Khong the ket noi AI"),
        );
      });
    });
  };

  const handleAiStreamEvent = (event, conversationId) => {
    if (!event || !event.type) return;

    if (event.type === "status") {
      if (event.conversationId) {
        setCurrentSessionId(event.conversationId);
      }
    }

    if (event.type === "chunk") {
      if (event.conversationId) {
        setCurrentSessionId(event.conversationId);
      }

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === conversationId
            ? {
                ...msg,
                text: msg.text + (event.content || ""),
                typing: true,
              }
            : msg,
        ),
      );
    }

    if (event.type === "done") {
      if (event.response?.conversationId) {
        setCurrentSessionId(event.response.conversationId);
      }

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === conversationId
            ? {
                id: event.response.aiMessage.messageId,
                role: "ai",
                text: event.response.aiMessage.messageText,
                typing: false,
              }
            : msg,
        ),
      );

      fetchHistories();
    }

    if (event.type === "error") {
      throw new Error(event.error);
    }
  };

  //Lấy lịch sử chat

  const fetchHistories = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      const res = await axios.get("http://10.0.2.2:8080/api/ai/chat/history", {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      const data = res.data || [];

      const mapped = data.map((conversation) => ({
        id: conversation.conversationId,
        title:
          conversation.messages
            ?.find((m) => m.senderType?.toUpperCase() === "USER")
            ?.messageText?.slice(0, 30) || "New Conversation",

        lastMessage:
          conversation.messages?.[conversation.messages.length - 1]
            ?.messageText || "",

        currentStep: conversation.currentStep,
        status: conversation.status,
        startedAt: conversation.startedAt,
        updatedAt: conversation.updatedAt,

        messages:
          conversation.messages?.map((msg) => ({
            id: msg.messageId,
            role: msg.senderType?.toUpperCase() === "USER" ? "user" : "ai",

            text: msg.messageText,
            intent: msg.intent,
            createdAt: msg.createdAt,
          })) || [],
      }));

      setHistories(mapped);

      // Hiển thị conversation đầu tiên
      if (mapped.length > 0) {
        setCurrentSessionId(mapped[0].id);
        setMessages(mapped[0].messages);
      } else {
        setCurrentSessionId(null);
        setMessages([
          {
            id: "1",
            role: "ai",
            text: "Xin chào tôi là Greeny AI. Bạn có câu hỏi nào dành cho tôi và cần tôi hỗ trợ về vấn đề gì!",
          },
        ]);
      }

      setHistories(mapped);
    } catch (err) {
      console.log("GET HISTORY ERROR:", err?.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchHistories();
  }, []);

  // ================= HISTORY ACTIONS =================
  const openHistory = (item) => {
    setMessages(item.messages);
    setCurrentSessionId(item.id);
    setShowHistory(false);
  };

  const deleteHistory = async (id) => {
    try {
      const token = await AsyncStorage.getItem("token");

      await axios.delete(`http://10.0.2.2:8080/api/ai/chat/history/${id}`, {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      // Xóa khỏi UI sau khi API thành công
      setHistories((prev) => prev.filter((h) => h.id !== id));

      // Nếu đang mở đoạn chat vừa xóa thì reset màn hình
      if (currentSessionId === id) {
        setCurrentSessionId(null);

        setMessages([
          {
            id: "1",
            role: "ai",
            text: "Xin chào tôi là Greeny AI. Bạn có câu hỏi nào dành cho tôi và cần tôi hỗ trợ về vấn đề gì!",
          },
        ]);
      }
    } catch (err) {
      console.log("DELETE HISTORY ERROR:", err.response?.data || err.message);
    }
  };

  const clearAllHistory = () => {
    setHistories([]);
    setCurrentSessionId(null);
    setMessages([
      {
        id: "1",
        role: "ai",
        text: "Xin chào tôi là Greeny AI. Bạn có câu hỏi nào dành cho tôi và cần tôi hỗ trợ về vấn đề gì!",
      },
    ]);
  };

  const handleNewChat = () => {
    const newId = Date.now().toString();

    const welcomeMessage = {
      id: "1",
      role: "ai",
      text: "Xin chào tôi là Greeny AI. Bạn có câu hỏi nào dành cho tôi và cần tôi hỗ trợ về vấn đề gì!",
    };

    const newChat = {
      id: newId,
      title: "New Chat",
      lastMessage: "",
      messages: [welcomeMessage],
    };

    setHistories((prev) => [newChat, ...prev]);

    // chuyển sang session mới
    setCurrentSessionId(null);

    // reset khung chat
    setMessages([welcomeMessage]);

    // đóng panel
    setShowHistory(false);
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
            onNewChat={handleNewChat}
            selectedId={currentSessionId}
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
