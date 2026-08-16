import React from "react";
import { StyleSheet, View, StyleProp, ViewStyle } from "react-native";
import { colors, radius, shadow } from "@/theme";

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padded?: boolean;
  noShadow?: boolean;
}

export function Card({ children, style, padded = true, noShadow }: CardProps) {
  return (
    <View
      style={[
        styles.card,
        padded && styles.padded,
        !noShadow && shadow.card,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
  },
  padded: {
    padding: 16,
  },
});
