import React from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { colors, gradients, spacing, typography } from "@/theme";
import { router } from "expo-router";

interface GradientHeaderProps {
  title: string;
  showBack?: boolean;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightPress?: () => void;
  rightIcon2?: keyof typeof Ionicons.glyphMap;
  onRightPress2?: () => void;
  height?: number;
}

export function GradientHeader({
  title,
  showBack,
  rightIcon,
  onRightPress,
  rightIcon2,
  onRightPress2,
  height = 96,
}: GradientHeaderProps) {
  const insets = useSafeAreaInsets();
  return (
    <LinearGradient
      colors={gradients.header}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.wrap, { paddingTop: insets.top + spacing.sm, height: height + insets.top }]}
    >
      <View style={styles.row}>
        {showBack ? (
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.iconBtn}
            hitSlop={10}
          >
            <Ionicons name="chevron-back" size={24} color={colors.white} />
          </TouchableOpacity>
        ) : (
          <View style={styles.iconBtn} />
        )}
        <Text style={[typography.h2, styles.title]} numberOfLines={1}>
          {title}
        </Text>
        <View style={styles.rightRow}>
          {rightIcon2 && (
            <TouchableOpacity onPress={onRightPress2} style={styles.iconBtn} hitSlop={10}>
              <Ionicons name={rightIcon2} size={22} color={colors.white} />
            </TouchableOpacity>
          )}
          {rightIcon ? (
            <TouchableOpacity onPress={onRightPress} style={styles.iconBtn} hitSlop={10}>
              <Ionicons name={rightIcon} size={22} color={colors.white} />
            </TouchableOpacity>
          ) : (
            !rightIcon2 && <View style={styles.iconBtn} />
          )}
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: spacing.lg,
    justifyContent: "flex-start",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    color: colors.white,
    flex: 1,
    textAlign: "left",
    marginLeft: spacing.sm,
  },
  iconBtn: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
  },
  rightRow: { flexDirection: "row", alignItems: "center" },
});
