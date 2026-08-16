import React, { useState } from "react";
import { SectionList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "@/theme";
import { ScreenHeader } from "@/components";
import { REMINDERS } from "@/data/mock";

const TYPE_ICON: Record<string, keyof typeof Ionicons.glyphMap> = {
  Water: "water",
  Fertilize: "flask",
  Mist: "cloud",
  Rotate: "sync",
  Prune: "cut",
};

const TYPE_COLOR: Record<string, string> = {
  Water: colors.accentBlue,
  Fertilize: colors.primary,
  Mist: colors.accentPurple,
  Rotate: colors.accentOrange,
  Prune: colors.danger,
};

export default function RemindersScreen() {
  const [done, setDone] = useState<Record<string, boolean>>(
    Object.fromEntries(REMINDERS.map((r) => [r.id, r.done]))
  );

  const toggle = (id: string) => setDone((d) => ({ ...d, [id]: !d[id] }));

  const todo = REMINDERS.filter((r) => !done[r.id]);
  const completed = REMINDERS.filter((r) => done[r.id]);

  const sections = [
    { title: `Today · ${todo.length} to-do`, data: todo },
    ...(completed.length ? [{ title: "Completed", data: completed }] : []),
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <ScreenHeader
        title="Care Reminders"
        rightIcon="add"
        onRightPress={() => router.push("/modals/add-reminder")}
      />
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}
        renderSectionHeader={({ section }) => (
          <Text style={[typography.h4, styles.sectionTitle]}>{section.title}</Text>
        )}
        renderItem={({ item }) => {
          const isDone = done[item.id];
          return (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => toggle(item.id)}
              style={[styles.row, isDone && { opacity: 0.55 }]}
            >
              <Image source={{ uri: item.plantImage }} style={styles.img} contentFit="cover" />
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={[typography.bodyMedium, isDone && styles.strike]}>{item.plantName}</Text>
                <View style={styles.typeRow}>
                  <Ionicons name={TYPE_ICON[item.type]} size={13} color={TYPE_COLOR[item.type]} />
                  <Text style={[typography.caption, { color: colors.textTertiary, marginLeft: 4 }]}>
                    {item.type} · {item.time}
                  </Text>
                </View>
              </View>
              <Ionicons
                name={isDone ? "checkmark-circle" : "ellipse-outline"}
                size={26}
                color={isDone ? colors.primary : colors.disabled}
              />
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { marginBottom: spacing.md, marginTop: spacing.sm, color: colors.textPrimary },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.sm,
    marginBottom: spacing.md,
  },
  img: { width: 52, height: 52, borderRadius: radius.md },
  typeRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  strike: { textDecorationLine: "line-through", color: colors.textTertiary },
});
