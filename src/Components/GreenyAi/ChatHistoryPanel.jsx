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
  onSelect,
  onDelete,
  onClearAll,
}) {
  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Chat History</Text>
          <Text style={styles.subtitle}>{histories.length} conversations</Text>
        </View>

        <TouchableOpacity style={styles.clearBtn} onPress={onClearAll}>
          <Ionicons name="trash-outline" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* EMPTY STATE */}
      {histories.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="chatbubble-ellipses-outline" size={50} color="#ccc" />
          <Text style={styles.emptyText}>No chat history yet</Text>
        </View>
      ) : (
        <FlatList
          data={histories}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => onSelect(item)}
              activeOpacity={0.8}
            >
              {/* LEFT ICON */}
              <View style={styles.avatar}>
                <Ionicons name="chatbubbles" size={18} color="#2E7D32" />
              </View>

              {/* CONTENT */}
              <View style={{ flex: 1 }}>
                <View style={styles.row}>
                  <Text style={styles.name} numberOfLines={1}>
                    {item.title || "New Chat"}
                  </Text>

                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>AI</Text>
                  </View>
                </View>

                <Text style={styles.preview} numberOfLines={1}>
                  {item.lastMessage}
                </Text>
              </View>

              {/* DELETE */}
              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => onDelete(item.id)}
              >
                <Ionicons name="close" size={18} color="#999" />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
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

  clearBtn: {
    backgroundColor: "#E53935",
    padding: 10,
    borderRadius: 10,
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

  avatar: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },

  name: {
    fontSize: 14,
    fontWeight: "800",
    color: "#1B1B1B",
    flex: 1,
  },

  badge: {
    backgroundColor: "#2E7D32",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginLeft: 6,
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