import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "@/theme";
import { ScreenHeader } from "@/components";
import { DIAGNOSE_HISTORY } from "@/data/mock";

const SEVERITY_COLOR: Record<string, string> = {
  Mild: colors.primary,
  Moderate: colors.accentOrange,
  Severe: colors.danger,
};

export default function DiagnoseHistoryScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <ScreenHeader title="Diagnose History" />
      <FlatList
        data={DIAGNOSE_HISTORY}
        keyExtractor={(d) => d.id}
        contentContainerStyle={{ padding: spacing.lg }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            activeOpacity={0.85}
            onPress={() => router.push("/diagnose/dis1")}
          >
            <Image source={{ uri: item.plantImage }} style={styles.img} contentFit="cover" />
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <Text style={typography.h4}>{item.diseaseName}</Text>
              <Text style={[typography.caption, { color: colors.textTertiary, marginTop: 4 }]}>
                {item.date}
              </Text>
            </View>
            <View style={[styles.severityChip, { backgroundColor: SEVERITY_COLOR[item.severity] + "22" }]}>
              <Text style={[typography.tiny, { color: SEVERITY_COLOR[item.severity], fontWeight: "700" }]}>
                {item.severity}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.sm,
    marginBottom: spacing.md,
  },
  img: { width: 60, height: 60, borderRadius: radius.md },
  severityChip: { paddingHorizontal: spacing.sm, paddingVertical: 4, borderRadius: radius.pill },
});
