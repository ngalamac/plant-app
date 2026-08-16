import "react-native-gesture-handler";
import React from "react";
import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { colors } from "@/theme";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="plant/[id]" options={{ presentation: "card" }} />
          <Stack.Screen
            name="modals/scan"
            options={{ presentation: "fullScreenModal", animation: "slide_from_bottom" }}
          />
          <Stack.Screen
            name="modals/choose-plants"
            options={{ presentation: "modal" }}
          />
          <Stack.Screen
            name="modals/create-collection"
            options={{ presentation: "modal" }}
          />
          <Stack.Screen
            name="modals/move-to-collection"
            options={{ presentation: "modal" }}
          />
          <Stack.Screen
            name="modals/add-reminder"
            options={{ presentation: "transparentModal", animation: "fade" }}
          />
          <Stack.Screen
            name="modals/sort-by"
            options={{ presentation: "transparentModal", animation: "fade" }}
          />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
