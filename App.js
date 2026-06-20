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

const Stack = createNativeStackNavigator();

export default function App() {
  const [loading, setLoading] = useState(true);
  const [introSeen, setIntroSeen] = useState(false);
  const [hasToken, setHasToken] = useState(false);

  useEffect(() => {
    const checkIntro = async () => {
      const value = await AsyncStorage.getItem("hasSeenIntro");
      setIntroSeen(value === "true");
      setLoading(false);
    };

    checkIntro();
  }, []);

  useEffect(() => {
    const checkIntro = async () => {
      const value = await AsyncStorage.getItem("hasSeenIntro");
      const token = await AsyncStorage.getItem("token");

      setIntroSeen(value === "true");
      setHasToken(!!token);

      setLoading(false);
    };

    checkIntro();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#2E7D32" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {introSeen ? (
          <>
            {!hasToken && (
              <>
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Register" component={RegisterScreen} />
              </>
            )}

            <Stack.Screen name="MainApp" component={MainTabNavigator} />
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
          </>
        ) : (
          <>
            <Stack.Screen name="Intro" component={IntroScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
