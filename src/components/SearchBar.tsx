import React from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing, typography } from "@/theme";

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (t: string) => void;
  onPress?: () => void;
  editable?: boolean;
  variant?: "outline" | "filled";
  style?: ViewStyle;
}

export function SearchBar({
  placeholder = "Search plants",
  value,
  onChangeText,
  onPress,
  editable = true,
  variant = "outline",
  style,
}: SearchBarProps) {
  const isFilled = variant === "filled";
  const Wrapper: any = editable ? View : TouchableOpacity;

  return (
    <Wrapper
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.wrap,
        isFilled
          ? { backgroundColor: colors.surface }
          : { backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.primary },
        style,
      ]}
    >
      <Ionicons name="search" size={19} color={colors.textTertiary} />
      {editable ? (
        <TextInput
          placeholder={placeholder}
          placeholderTextColor={colors.textTertiary}
          value={value}
          onChangeText={onChangeText}
          style={[typography.body, styles.input]}
        />
      ) : (
        <Text style={[typography.body, styles.input, { color: colors.textTertiary }]}>
          {placeholder}
        </Text>
      )}
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: radius.pill,
    paddingHorizontal: spacing.lg,
    height: 46,
  },
  input: {
    flex: 1,
    marginLeft: spacing.sm,
    color: colors.textPrimary,
    padding: 0,
  },
});
