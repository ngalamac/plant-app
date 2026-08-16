import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "@/theme";
import { Button, ScreenHeader } from "@/components";

const ICONS: (keyof typeof Ionicons.glyphMap)[] = [
  "leaf",
  "flower",
  "flame",
  "rose",
  "nutrition",
  "sunny",
];

const COLORS_SWATCH = [colors.primary, colors.accentOrange, colors.accentBlue, colors.accentPurple, colors.danger, colors.accentYellow];

export default function CreateCollectionModal() {
  const [name, setName] = useState("");
  const [icon, setIcon] = useState(ICONS[0]);
  const [color, setColor] = useState(COLORS_SWATCH[0]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <ScreenHeader
        title="New Collection"
        leftLabel="Cancel"
        onLeftPress={() => router.back()}
        rightLabel="Create"
        onRightPress={() => router.back()}
      />
      <View style={{ padding: spacing.lg }}>
        <View style={styles.previewWrap}>
          <View style={[styles.previewIcon, { backgroundColor: color }]}>
            <Ionicons name={icon} size={30} color={colors.white} />
          </View>
        </View>

        <Text style={[typography.captionMedium, { color: colors.textSecondary, marginBottom: spacing.sm }]}>
          COLLECTION NAME
        </Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="e.g. Balcony Herbs"
          placeholderTextColor={colors.textTertiary}
          style={styles.input}
        />

        <Text style={[typography.captionMedium, { color: colors.textSecondary, marginTop: spacing.xl, marginBottom: spacing.sm }]}>
          ICON
        </Text>
        <View style={styles.swatchRow}>
          {ICONS.map((ic) => (
            <TouchableOpacity
              key={ic}
              style={[styles.iconChoice, icon === ic && { borderColor: colors.primary }]}
              onPress={() => setIcon(ic)}
            >
              <Ionicons name={ic} size={20} color={icon === ic ? colors.primary : colors.textSecondary} />
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[typography.captionMedium, { color: colors.textSecondary, marginTop: spacing.xl, marginBottom: spacing.sm }]}>
          COLOR
        </Text>
        <View style={styles.swatchRow}>
          {COLORS_SWATCH.map((c) => (
            <TouchableOpacity
              key={c}
              style={[styles.colorChoice, { backgroundColor: c }, color === c && styles.colorChoiceActive]}
              onPress={() => setColor(c)}
            />
          ))}
        </View>

        <Button
          label="Create Collection"
          onPress={() => router.back()}
          disabled={!name.trim()}
          style={{ marginTop: spacing.xxl }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  previewWrap: { alignItems: "center", marginBottom: spacing.xl },
  previewIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    height: 50,
    fontSize: 16,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  swatchRow: { flexDirection: "row", flexWrap: "wrap" },
  iconChoice: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
    marginBottom: spacing.md,
  },
  colorChoice: {
    width: 34,
    height: 34,
    borderRadius: 17,
    marginRight: spacing.md,
    marginBottom: spacing.md,
  },
  colorChoiceActive: { borderWidth: 3, borderColor: colors.textPrimary },
});
