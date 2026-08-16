import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors, spacing, typography } from "@/theme";

interface ScreenHeaderProps {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  rightLabel?: string;
  onRightPress?: () => void;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  leftLabel?: string;
  onLeftPress?: () => void;
}

export function ScreenHeader({
  title,
  showBack = true,
  onBack,
  rightLabel,
  onRightPress,
  rightIcon,
  leftLabel,
  onLeftPress,
}: ScreenHeaderProps) {
  return (
    <View style={styles.row}>
      <TouchableOpacity
        onPress={onLeftPress ?? onBack ?? (() => router.back())}
        style={styles.side}
        hitSlop={10}
      >
        {leftLabel ? (
          <Text style={[typography.body, { color: colors.textPrimary }]}>{leftLabel}</Text>
        ) : showBack ? (
          <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
        ) : null}
      </TouchableOpacity>
      <Text style={[typography.h4, { flex: 2, textAlign: "center" }]} numberOfLines={1}>
        {title}
      </Text>
      <TouchableOpacity
        onPress={onRightPress}
        style={[styles.side, { alignItems: "flex-end" }]}
        hitSlop={10}
        disabled={!onRightPress}
      >
        {rightIcon ? (
          <Ionicons name={rightIcon} size={22} color={colors.textPrimary} />
        ) : rightLabel ? (
          <Text style={[typography.bodyMedium, { color: colors.primary }]}>{rightLabel}</Text>
        ) : null}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  side: { flex: 1 },
});
