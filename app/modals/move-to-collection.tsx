import React, { useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "@/theme";
import { Button, ScreenHeader } from "@/components";
import { COLLECTIONS } from "@/data/mock";

export default function MoveToCollectionModal() {
  const [selected, setSelected] = useState<string | null>(COLLECTIONS[0]?.id ?? null);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <ScreenHeader title="Save to My Garden" leftLabel="Cancel" onLeftPress={() => router.back()} />
      <FlatList
        data={COLLECTIONS}
        keyExtractor={(c) => c.id}
        contentContainerStyle={{ padding: spacing.lg }}
        ListHeaderComponent={
          <TouchableOpacity
            style={styles.newRow}
            activeOpacity={0.8}
            onPress={() => router.push("/modals/create-collection")}
          >
            <View style={styles.newIcon}>
              <Ionicons name="add" size={20} color={colors.primary} />
            </View>
            <Text style={[typography.bodyMedium, { color: colors.primary, marginLeft: spacing.md }]}>
              Create New Collection
            </Text>
          </TouchableOpacity>
        }
        renderItem={({ item }) => {
          const isSelected = selected === item.id;
          return (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setSelected(item.id)}
              style={[styles.row, isSelected && styles.rowActive]}
            >
              <Text style={typography.bodyMedium}>{item.name}</Text>
              <Text style={[typography.caption, { color: colors.textTertiary, marginLeft: spacing.sm }]}>
                {item.plantIds.length} plants
              </Text>
              <View style={{ flex: 1 }} />
              <Ionicons
                name={isSelected ? "checkmark-circle" : "ellipse-outline"}
                size={22}
                color={isSelected ? colors.primary : colors.disabled}
              />
            </TouchableOpacity>
          );
        }}
      />
      <View style={{ padding: spacing.lg }}>
        <Button label="Save" onPress={() => router.back()} disabled={!selected} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  newRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: "dashed",
  },
  newIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  rowActive: { borderWidth: 1.5, borderColor: colors.primary },
});
