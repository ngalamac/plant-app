import React from "react";
import {
  ActivityIndicator,
  GestureResponderEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, gradients, radius, spacing, typography } from "@/theme";
import { Ionicons } from "@expo/vector-icons";

type Variant = "primary" | "outline" | "ghost" | "dark";
type Size = "md" | "lg" | "sm";

interface ButtonProps {
  label: string;
  onPress?: (e: GestureResponderEvent) => void;
  variant?: Variant;
  size?: Size;
  icon?: keyof typeof Ionicons.glyphMap;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  fullWidth?: boolean;
}

const heights: Record<Size, number> = { sm: 38, md: 48, lg: 56 };

export function Button({
  label,
  onPress,
  variant = "primary",
  size = "md",
  icon,
  loading,
  disabled,
  style,
  fullWidth = true,
}: ButtonProps) {
  const height = heights[size];
  const content = (
    <View style={styles.content}>
      {loading ? (
        <ActivityIndicator
          color={variant === "outline" || variant === "ghost" ? colors.primary : colors.white}
        />
      ) : (
        <>
          {icon && (
            <Ionicons
              name={icon}
              size={size === "sm" ? 16 : 20}
              color={
                variant === "outline" || variant === "ghost" ? colors.primary : colors.white
              }
              style={{ marginRight: 8 }}
            />
          )}
          <Text
            style={[
              typography.button,
              size === "sm" && { fontSize: 14 },
              {
                color:
                  variant === "outline" || variant === "ghost" ? colors.primary : colors.white,
              },
            ]}
            numberOfLines={1}
          >
            {label}
          </Text>
        </>
      )}
    </View>
  );

  const base: ViewStyle = {
    height,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    width: fullWidth ? "100%" : undefined,
    paddingHorizontal: spacing.xl,
    opacity: disabled ? 0.5 : 1,
  };

  if (variant === "primary") {
    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        disabled={disabled || loading}
        style={[{ width: fullWidth ? "100%" : undefined }, style]}
      >
        <LinearGradient
          colors={gradients.button}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={base}
        >
          {content}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === "dark") {
    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        disabled={disabled || loading}
        style={[base, { backgroundColor: colors.textPrimary }, style]}
      >
        {content}
      </TouchableOpacity>
    );
  }

  if (variant === "outline") {
    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        disabled={disabled || loading}
        style={[
          base,
          { backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.primary },
          style,
        ]}
      >
        {content}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={onPress}
      disabled={disabled || loading}
      style={[base, { backgroundColor: "transparent" }, style]}
    >
      {content}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  content: { flexDirection: "row", alignItems: "center", justifyContent: "center" },
});
