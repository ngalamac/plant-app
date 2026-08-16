import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, typography } from "@/theme";

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
  showMore?: boolean;
  onMorePress?: () => void;
}

export function SectionHeader({
  title,
  actionLabel,
  onActionPress,
  showMore,
  onMorePress,
}: SectionHeaderProps) {
  return (
    <View style={styles.row}>
      <Text style={[typography.h3, { color: colors.textPrimary }]}>{title}</Text>
      {actionLabel && (
        <TouchableOpacity onPress={onActionPress} hitSlop={8}>
          <Text style={[typography.bodyMedium, { color: colors.primary }]}>{actionLabel}</Text>
        </TouchableOpacity>
      )}
      {showMore && (
        <TouchableOpacity onPress={onMorePress} hitSlop={8}>
          <Ionicons name="ellipsis-horizontal" size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
});
