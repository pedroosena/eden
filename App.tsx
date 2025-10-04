import { Platform, StyleSheet, Text, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import {
  GestureHandlerRootView,
  Pressable,
} from "react-native-gesture-handler";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";

import { useFonts } from "expo-font";

import Routes from "./src/routes/routes";
import ThemeProvider, { ThemeContext } from "./src/contexts/ThemeContext";

import { AuthProvider } from "./src/contexts/AuthContext";
import * as Notifications from "expo-notifications";
import { useContext, useEffect, useRef } from "react";
import * as Device from "expo-device";
import { StatusBar } from "expo-status-bar";

import "react-native-reanimated";
import "react-native-gesture-handler";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [fontsLoaded] = useFonts({
    "Lexend-Black": require("./assets/fonts/Lexend-Black.ttf"),
    "Lexend-Bold": require("./assets/fonts/Lexend-Bold.ttf"),
    "Lexend-ExtraBold": require("./assets/fonts/Lexend-ExtraBold.ttf"),
    "Lexend-ExtraLight": require("./assets/fonts/Lexend-ExtraLight.ttf"),
    "Lexend-Light": require("./assets/fonts/Lexend-Light.ttf"),
    "Lexend-Medium": require("./assets/fonts/Lexend-Medium.ttf"),
    "Lexend-Regular": require("./assets/fonts/Lexend-Regular.ttf"),
    "Lexend-SemiBold": require("./assets/fonts/Lexend-SemiBold.ttf"),
    "Lexend-Thin": require("./assets/fonts/Lexend-Thin.ttf"),
  });

  const { currentTheme } = useContext(ThemeContext);

  const notificationListener = useRef();
  const responseListener = useRef();

  useEffect(() => {
    registerForNotifications();

    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        console.log("Notification received:", notification);
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log("Notification tapped:", response);
      });

    return () => {
      notificationListener.current?.remove();
      responseListener.current?.remove();
    };
  }, []);

  async function registerForNotifications() {
    if (Device.isDevice && Platform.OS !== "web") {
      const { status } = await Notifications.getPermissionsAsync();
      if (status !== "granted") {
        await Notifications.requestPermissionsAsync();
      }
    }
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <GestureHandlerRootView>
          <BottomSheetModalProvider>
            <ThemeProvider>
              <AuthProvider>
                <StatusBar style={currentTheme == "light" ? "light" : "dark"} />
                <Routes />
              </AuthProvider>
            </ThemeProvider>
          </BottomSheetModalProvider>
        </GestureHandlerRootView>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
