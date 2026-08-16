import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing, typography } from "@/theme";

type TagKind = "Superhot" | "Hot" | "New" | "Trending" | "healthy" | "warning" | "sick";

const CONFIG: Record<TagKind, { bg: string; fg: string; label: string; icon?: string }> = {
  Superhot: { bg: "#FDEBD9", fg: "#E8593F", label: "🔥 Superhot" },
  Hot: { bg: "#FDEFD9", fg: "#F4A73D", label: "Hot" },
  New: { bg: "#F4A73D", fg: colors.white, label: "New" },
  Trending: { bg: "#E4F7EE", fg: colors.primary, label: "Trending" },
  healthy: { bg: "#E4F7EE", fg: colors.primary, label: "Healthy" },
  warning: { bg: "#FDEFD9", fg: "#F4A73D", label: "Needs care" },
  sick: { bg: "#FBE4E0", fg: colors.danger, label: "Sick" },
};

export function Tag({ kind, style }: { kind: TagKind; style?: any }) {
  const c = CONFIG[kind];
  return (
    <View style={[styles.chip, { backgroundColor: c.bg }, style]}>
      <Text style={[typography.tiny, { color: c.fg, fontWeight: "700" }]}>{c.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: radius.pill,
    alignSelf: "flex-start",
  },
});
