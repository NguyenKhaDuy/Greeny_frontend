import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import IntroScreen from "./src/Screens/IntroScreen";
import LoginScreen from "./src/Screens/LoginScreen";
import RegisterScreen from "./src/Screens/RegisterScreen";

import MainTabNavigator from "./src/Navigation/MainTabNavigator";
import ProductDetailScreen from "./src/Screens/ProductDetailScreen";
import OrderScreen from "./src/Screens/OrderScreen";
import OrderDetailScreen from "./src/Screens/OrderDetailScreen";
import NotificationScreen from "./src/Screens/NotificationScreen";
import NotificationDetailScreen from "./src/Screens/NotificationDetailScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* AUTH FLOW */}
        <Stack.Screen name="Intro" component={IntroScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />

        {/* MAIN APP (TAB ROOT) */}
        <Stack.Screen
          name="MainApp"
          component={MainTabNavigator}
          options={{
            headerShown: false,
            gestureEnabled: false,
          }}
        />

        <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
        <Stack.Screen name="Order" component={OrderScreen} />
        <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
        <Stack.Screen name="Notification" component={NotificationScreen} />
        <Stack.Screen name="NotificationDetail" component={NotificationDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
