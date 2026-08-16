import React from "react";
import { Tabs } from "expo-router";
import { Platform, View } from "react-native";
import { colors } from "@/theme";
import { TabBarIcon, ScanFAB } from "@/components";

export default function TabsLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: {
            height: Platform.OS === "ios" ? 84 : 66,
            backgroundColor: colors.surface,
            borderTopWidth: 1,
            borderTopColor: colors.border,
          },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textTertiary,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabBarIcon name={focused ? "home" : "home-outline"} focused={focused} label="Home" />
            ),
          }}
        />
        <Tabs.Screen
          name="diagnose"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabBarIcon
                name={focused ? "medkit" : "medkit-outline"}
                focused={focused}
                label="Diagnose"
              />
            ),
          }}
        />
        <Tabs.Screen
          name="scan-placeholder"
          options={{
            tabBarIcon: () => null,
            tabBarButton: () => <ScanFAB />,
          }}
          listeners={{
            tabPress: (e) => e.preventDefault(),
          }}
        />
        <Tabs.Screen
          name="garden"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabBarIcon
                name={focused ? "leaf" : "leaf-outline"}
                focused={focused}
                label="My Plants"
              />
            ),
          }}
        />
        <Tabs.Screen
          name="more"
          options={{
            tabBarIcon: ({ focused }) => (
              <TabBarIcon name={focused ? "grid" : "grid-outline"} focused={focused} label="More" />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}
