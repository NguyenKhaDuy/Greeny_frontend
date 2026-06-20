import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import HomeScreen from "../Screens/HomeScreen";
import ProductScreen from "../Screens/ProductScreen";
import GreenyAI from "../Screens/GreenyAIScreen";
import CartScreen from "../Screens/CartScreen";
import ProfileScreen from "../Screens/ProfileScreen";

const Tab = createBottomTabNavigator();

// ===== SCREENS =====
const Screen = ({ title }) => (
  <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
    <Text>{title}</Text>
  </View>
);

// const Home = () => <Screen title="Home" />;
// const Product = () => <Screen title="Product" />;
// const AI = () => <Screen title="Green AI" />;
// const Cart = () => <Screen title="Cart" />;
// const Profile = () => <Screen title="Profile" />;

// ===== CUSTOM TAB BAR (QUAN TRỌNG NHẤT) =====
function CustomTabBar({ state, descriptors, navigation }) {
  return (
    <View style={styles.tabBar}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        // ===== AI CENTER BUTTON =====
        if (route.name === "AI") {
          return (
            <Pressable key={route.key} onPress={onPress} style={styles.aiWrap}>
              <View style={styles.aiOuter}>
                <View style={styles.aiInner}>
                  <Ionicons name="sparkles" size={26} color="#fff" />
                </View>
              </View>
              <Text style={styles.aiLabel}>Green AI</Text>
            </Pressable>
          );
        }

        // ===== NORMAL TAB =====
      const icon =
        route.name === "Home"
          ? "home-outline"
          : route.name === "Product"
            ? "leaf-outline"
            : route.name === "Cart"
              ? "cart-outline"
              : "person-outline";

       const label =
         route.name === "Home"
           ? "Home"
           : route.name === "Product"
             ? "Product"
             : route.name === "Cart"
               ? "Cart"
               : "Profile";

        return (
          <Pressable key={route.key} onPress={onPress} style={styles.item}>
            <Ionicons
              name={icon}
              size={22}
              color={isFocused ? "#2E7D32" : "#8A8A8A"}
            />

            <Text
              style={[
                styles.label,
                isFocused && { color: "#2E7D32", fontWeight: "600" },
              ]}
            >
              {label}
            </Text>

            {isFocused && route.name !== "AI" && <View style={styles.dot} />}
          </Pressable>
        );
      })}
    </View>
  );
}

// ===== NAVIGATOR =====
export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        detachInactiveScreens: false,
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Product" component={ProductScreen} />
      <Tab.Screen name="AI" component={GreenyAI} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// ===== STYLE (CLEAN + MODERN) =====
const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    position: "absolute",
    left: 18,
    right: 18,
    bottom: 18,
    height: 80,
    zIndex: 100,
    elevation: 20,
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.9)",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 12,
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },

  item: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  label: {
    fontSize: 11,
    color: "#8A8A8A",
    marginTop: 3,
  },

  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#2E7D32",
    marginTop: 3,
  },

  // ===== AI CENTER =====
  aiWrap: {
    top: -18,
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },

  aiOuter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(46,125,50,0.12)",
    justifyContent: "center",
    alignItems: "center",
  },

  aiInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#2E7D32",
    justifyContent: "center",
    alignItems: "center",
  },

  aiLabel: {
    fontSize: 11,
    color: "#2E7D32",
    fontWeight: "600",
    marginTop: 4,
  },
});
