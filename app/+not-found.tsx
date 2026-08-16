import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Link, Stack } from "expo-router";
import { colors, spacing, typography } from "@/theme";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Oops!" }} />
      <View style={styles.container}>
        <Text style={typography.h3}>This screen doesn't exist.</Text>
        <Link href="/" style={styles.link}>
          <Text style={{ color: colors.primary }}>Go to home screen</Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: spacing.xl },
  link: { marginTop: spacing.lg, paddingVertical: spacing.md },
});
