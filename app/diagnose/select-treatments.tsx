import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "@/theme";
import { Button, Card, ScreenHeader } from "@/components";
import { DISEASES } from "@/data/mock";

const ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  organic: "leaf-outline",
  chemical: "flask-outline",
  cultural: "cut-outline",
};

export default function SelectTreatmentsScreen() {
  const disease = DISEASES[0];
  const [selected, setSelected] = useState<string[]>(disease.treatments.map((t) => t.id));

  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <ScreenHeader title="Select Treatments" leftLabel="Cancel" rightLabel="Done" onRightPress={() => router.push("/diagnose/revive-plan")} />
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <Text style={[typography.caption, { color: colors.textTertiary, marginBottom: spacing.lg }]}>
          Choose the desired treatments for {disease.name.toLowerCase()}. You can adjust this plan
          any time.
        </Text>
        {disease.treatments.map((t) => {
          const isSelected = selected.includes(t.id);
          return (
            <TouchableOpacity key={t.id} activeOpacity={0.8} onPress={() => toggle(t.id)}>
              <Card style={[styles.row, isSelected && styles.rowSelected]}>
                <View style={[styles.iconWrap, isSelected && { backgroundColor: colors.primary }]}>
                  <Ionicons
                    name={ICONS[t.icon]}
                    size={20}
                    color={isSelected ? colors.white : colors.primary}
                  />
                </View>
                <View style={{ flex: 1, marginLeft: spacing.md }}>
                  <Text style={typography.bodyMedium}>{t.title}</Text>
                  <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
                    {t.description}
                  </Text>
                </View>
                <Ionicons
                  name={isSelected ? "checkbox" : "square-outline"}
                  size={22}
                  color={isSelected ? colors.primary : colors.disabled}
                />
              </Card>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      <View style={{ padding: spacing.lg }}>
        <Button label={`Create Plan (${selected.length})`} onPress={() => router.push("/diagnose/revive-plan")} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", marginBottom: spacing.md },
  rowSelected: { borderWidth: 1.5, borderColor: colors.primary },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
});
