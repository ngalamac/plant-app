import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "@/theme";
import { Button, Card, ScreenHeader } from "@/components";
import { DISEASES } from "@/data/mock";

const disease = DISEASES[0];

export default function RevivePlanScreen() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => setChecked((c) => ({ ...c, [id]: !c[id] }));

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <ScreenHeader title="Revive Plan" rightIcon="ellipsis-horizontal" onRightPress={() => {}} />
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}>
        <Card style={styles.headerCard}>
          <View style={styles.iconCircle}>
            <Ionicons name="leaf" size={22} color={colors.white} />
          </View>
          <View style={{ flex: 1, marginLeft: spacing.md }}>
            <Text style={typography.h4}>{disease.plantName}</Text>
            <Text style={[typography.caption, { color: colors.accentOrange, marginTop: 2 }]}>
              Treating: {disease.name}
            </Text>
          </View>
        </Card>

        <Text style={[typography.h4, { marginTop: spacing.xl, marginBottom: spacing.md }]}>
          Recommended treatments
        </Text>
        <Text style={[typography.caption, { color: colors.textTertiary, marginBottom: spacing.lg }]}>
          Complete these steps over the next 7-10 days to help your plant recover.
        </Text>

        {disease.treatments.map((t, i) => (
          <TouchableOpacity key={t.id} activeOpacity={0.8} onPress={() => toggle(t.id)}>
            <Card style={styles.stepCard}>
              <View style={styles.stepNumWrap}>
                <Text style={[typography.bodyMedium, { color: colors.primaryDarker }]}>{i + 1}</Text>
              </View>
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={[typography.bodyMedium, checked[t.id] && styles.strike]}>{t.title}</Text>
                <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
                  {t.description}
                </Text>
              </View>
              <Ionicons
                name={checked[t.id] ? "checkmark-circle" : "ellipse-outline"}
                size={24}
                color={checked[t.id] ? colors.primary : colors.disabled}
              />
            </Card>
          </TouchableOpacity>
        ))}

        <Button
          label="Add Reminders for This Plan"
          icon="alarm-outline"
          variant="outline"
          onPress={() => router.push("/reminders")}
          style={{ marginTop: spacing.lg }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  headerCard: { flexDirection: "row", alignItems: "center" },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  stepCard: { flexDirection: "row", alignItems: "center", marginBottom: spacing.md },
  stepNumWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  strike: { textDecorationLine: "line-through", color: colors.textTertiary },
});
