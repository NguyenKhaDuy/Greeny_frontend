import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ChatHistoryPanel({
  histories,
  selectedId,
  onSelect,
  onDelete,
  onClearAll,
  onNewChat,
}) {

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Chat History</Text>
          <Text style={styles.subtitle}>{histories.length} conversations</Text>
        </View>
      </View>

      {/* NEW CHAT */}
      <TouchableOpacity
        style={[styles.card, styles.newChatCard]}
        activeOpacity={0.8}
        onPress={onNewChat}
      >
        <View style={styles.newAvatar}>
          <Ionicons name="add-circle" size={22} color="#2E7D32" />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.newChatTitle}>New Chat</Text>
          <Text style={styles.preview}>Start a new conversation with AI</Text>
        </View>

        <Ionicons name="chevron-forward" size={20} color="#999" />
      </TouchableOpacity>

      {/* EMPTY */}
      {histories.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="chatbubble-ellipses-outline" size={50} color="#ccc" />
          <Text style={styles.emptyText}>No chat history yet</Text>
        </View>
      ) : (
        <FlatList
          data={histories}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const isSelected = selectedId === item.id;

            return (
              <TouchableOpacity
                style={[styles.card, isSelected && styles.selectedCard]}
                activeOpacity={0.8}
                onPress={() => onSelect(item)}
              >
                <View
                  style={[styles.avatar, isSelected && styles.selectedAvatar]}
                >
                  <Ionicons
                    name="chatbubbles"
                    size={18}
                    color={isSelected ? "#fff" : "#2E7D32"}
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <View style={styles.row}>
                    <Text
                      numberOfLines={1}
                      style={[styles.name, isSelected && styles.selectedName]}
                    >
                      {item.title || "New Chat"}
                    </Text>

                    <View
                      style={[styles.badge, isSelected && styles.selectedBadge]}
                    >
                      <Text style={styles.badgeText}>AI</Text>
                    </View>
                  </View>

                  <Text
                    numberOfLines={1}
                    style={[
                      styles.preview,
                      isSelected && styles.selectedPreview,
                    ]}
                  >
                    {item.lastMessage}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={() => onDelete(item.id)}
                >
                  <Ionicons
                    name="close"
                    size={18}
                    color={isSelected ? "#2E7D32" : "#999"}
                  />
                </TouchableOpacity>
              </TouchableOpacity>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
    padding: 14,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  title: {
    fontSize: 20,
    fontWeight: "900",
    color: "#111",
  },

  subtitle: {
    fontSize: 12,
    color: "#888",
    marginTop: 2,
  },

  newChatCard: {
    borderWidth: 1.5,
    borderColor: "#2E7D32",
    backgroundColor: "#F8FFF9",
  },

  newAvatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  newChatTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#2E7D32",
    marginBottom: 2,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 16,
    marginBottom: 12,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },

  /* ===== CHAT ĐANG CHỌN ===== */

  selectedCard: {
    backgroundColor: "#E8F5E9",
    borderWidth: 2,
    borderColor: "#2E7D32",
    elevation: 6,
    shadowColor: "#2E7D32",
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },

  avatar: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  selectedAvatar: {
    backgroundColor: "#2E7D32",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },

  name: {
    flex: 1,
    fontSize: 14,
    fontWeight: "800",
    color: "#1B1B1B",
  },

  selectedName: {
    color: "#2E7D32",
  },

  badge: {
    backgroundColor: "#2E7D32",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginLeft: 6,
  },

  selectedBadge: {
    backgroundColor: "#1B5E20",
  },

  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },

  preview: {
    fontSize: 12,
    color: "#666",
  },

  selectedPreview: {
    color: "#2E7D32",
  },

  deleteBtn: {
    padding: 6,
  },

  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 60,
  },

  emptyText: {
    marginTop: 10,
    color: "#999",
    fontSize: 13,
  },
});
