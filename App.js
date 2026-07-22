import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { View, ActivityIndicator } from "react-native";

import IntroScreen from "./src/Screens/IntroScreen";
import LoginScreen from "./src/Screens/LoginScreen";
import RegisterScreen from "./src/Screens/RegisterScreen";

import MainTabNavigator from "./src/Navigation/MainTabNavigator";

import ProductDetailScreen from "./src/Screens/ProductDetailScreen";
import OrderScreen from "./src/Screens/OrderScreen";
import OrderDetailScreen from "./src/Screens/OrderDetailScreen";
import NotificationScreen from "./src/Screens/NotificationScreen";
import NotificationDetailScreen from "./src/Screens/NotificationDetailScreen";
import CheckoutScreen from "./src/Screens/CheckoutScreen";
import EditProfileScreen from "./src/Screens/EditProfileScreen";
import AddressScreen from "./src/Screens/AddressScreen";
import AddAddressScreen from "./src/Screens/AddAddressScreen";
import ChangePasswordScreen from "./src/Screens/ChangePasswordScreen";
import ArticleDetailScreen from "./src/Screens/ArticleDetailScreen";
import ArticleScreen from "./src/Screens/ArticleScreen";
import ReviewScreen from "./src/Screens/ReviewScreen";
import AuthContext from "./src/Contexts/AuthContext ";
import { CartProvider } from "./src/Contexts/CartContext";

const Stack = createNativeStackNavigator();

export default function App() {
  const [loading, setLoading] = useState(true);
  const [introSeen, setIntroSeen] = useState(false);
  const [hasToken, setHasToken] = useState(false);

  useEffect(() => {
    const init = async () => {
      const intro = await AsyncStorage.getItem("hasSeenIntro");
      const token = await AsyncStorage.getItem("token");

      setIntroSeen(intro === "true");
      setHasToken(!!token);
      setLoading(false);
    };

    init();
  }, []);

  useEffect(() => {
    console.log("hasToken changed:", hasToken);
  }, [hasToken]);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color="#2E7D32" />
      </View>
    );
  }

  return (
    <CartProvider>
      <AuthContext.Provider value={{ hasToken, setHasToken }}>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName={
              !introSeen ? "Intro" : !hasToken ? "Login" : "MainApp"
            }
            screenOptions={{ headerShown: false }}
          >
            {/* AUTH FLOW */}
            <Stack.Screen name="Intro" component={IntroScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />

            {/* MAIN APP */}
            <Stack.Screen name="MainApp" component={MainTabNavigator} />

            {/* DETAIL SCREENS */}
            <Stack.Screen
              name="ProductDetail"
              component={ProductDetailScreen}
            />
            <Stack.Screen name="Order" component={OrderScreen} />
            <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
            <Stack.Screen name="Notification" component={NotificationScreen} />
            <Stack.Screen
              name="NotificationDetail"
              component={NotificationDetailScreen}
            />
            <Stack.Screen name="Checkout" component={CheckoutScreen} />
            <Stack.Screen name="EditProfile" component={EditProfileScreen} />
            <Stack.Screen name="Address" component={AddressScreen} />
            <Stack.Screen name="AddAddress" component={AddAddressScreen} />
            <Stack.Screen
              name="ChangePassword"
              component={ChangePasswordScreen}
            />
            <Stack.Screen
              name="ArticleDetail"
              component={ArticleDetailScreen}
              options={{ headerShown: false }}
            />

            <Stack.Screen name="Review" component={ReviewScreen} />
            <Stack.Screen name="Article" component={ArticleScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </AuthContext.Provider>
    </CartProvider>
  );
}
