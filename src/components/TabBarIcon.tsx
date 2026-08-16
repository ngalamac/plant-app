import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, typography } from "@/theme";

export function TabBarIcon({
  name,
  focused,
  label,
}: {
  name: keyof typeof Ionicons.glyphMap;
  focused: boolean;
  label: string;
}) {
  return (
    <View style={styles.wrap}>
      <Ionicons name={name} size={23} color={focused ? colors.primary : colors.textTertiary} />
      <Text
        style={[
          typography.tiny,
          { color: focused ? colors.primary : colors.textTertiary, marginTop: 3, fontWeight: focused ? "700" : "500" },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: "center", justifyContent: "center", paddingTop: 6 },
});
