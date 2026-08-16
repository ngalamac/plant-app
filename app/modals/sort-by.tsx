import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors, radius, spacing, typography } from "@/theme";

const OPTIONS = [
  { key: "name", label: "Name (A-Z)" },
  { key: "recent", label: "Recently added" },
  { key: "care", label: "Care needed" },
  { key: "health", label: "Health status" },
];

export default function SortByModal() {
  const [selected, setSelected] = useState("recent");

  return (
    <Pressable style={styles.backdrop} onPress={() => router.back()}>
      <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
        <View style={styles.handle} />
        <Text style={[typography.h4, { marginBottom: spacing.lg }]}>Sort by</Text>
        {OPTIONS.map((o) => (
          <TouchableOpacity
            key={o.key}
            style={styles.row}
            onPress={() => {
              setSelected(o.key);
              router.back();
            }}
          >
            <Text
              style={[
                typography.body,
                { color: selected === o.key ? colors.primary : colors.textPrimary },
              ]}
            >
              {o.label}
            </Text>
            {selected === o.key && <Ionicons name="checkmark" size={18} color={colors.primary} />}
          </TouchableOpacity>
        ))}
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: "rgba(9,26,19,0.4)", justifyContent: "flex-end" },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    padding: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.disabled,
    alignSelf: "center",
    marginBottom: spacing.lg,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
});
