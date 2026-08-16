import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "@/theme";
import { Button, ScreenHeader } from "@/components";
import { TrendingPlantCard } from "@/components/PlantCard";
import { PLANTS } from "@/data/mock";

const STEPS = ["Location", "Light", "Goal", "Results"] as const;

const LOCATIONS = ["Indoor", "Balcony", "Garden", "Office"];
const LIGHT_OPTIONS = ["Full sun", "Partial sun", "Bright shade", "Low light"];
const GOALS = ["Easy care", "Flowering", "Air purifying", "Edible"];

export default function PlantFinderScreen() {
  const [step, setStep] = useState(0);
  const [location, setLocation] = useState<string | null>(null);
  const [light, setLight] = useState<string | null>(null);
  const [goal, setGoal] = useState<string | null>(null);

  const canNext = step === 0 ? !!location : step === 1 ? !!light : step === 2 ? !!goal : true;

  const results = PLANTS.slice(0, 6);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <ScreenHeader title="Plant Finder" />

      {/* Progress dots */}
      <View style={styles.progressRow}>
        {STEPS.map((s, i) => (
          <View key={s} style={styles.progressItem}>
            <View
              style={[
                styles.progressDot,
                i <= step && { backgroundColor: colors.primary },
              ]}
            />
            {i < STEPS.length - 1 && (
              <View style={[styles.progressLine, i < step && { backgroundColor: colors.primary }]} />
            )}
          </View>
        ))}
      </View>

      <ScrollView contentContainerStyle={{ padding: spacing.lg, flexGrow: 1 }}>
        {step === 0 && (
          <>
            <Text style={typography.h2}>Where will your plant live?</Text>
            <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.sm }]}>
              This helps us recommend plants suited to the space.
            </Text>
            <View style={styles.optionsGrid}>
              {LOCATIONS.map((l) => (
                <TouchableOpacity
                  key={l}
                  style={[styles.optionTile, location === l && styles.optionTileActive]}
                  onPress={() => setLocation(l)}
                >
                  <Ionicons
                    name="home-outline"
                    size={24}
                    color={location === l ? colors.primary : colors.textSecondary}
                  />
                  <Text
                    style={[
                      typography.bodyMedium,
                      { marginTop: spacing.sm, color: location === l ? colors.primary : colors.textPrimary },
                    ]}
                  >
                    {l}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {step === 1 && (
          <>
            <Text style={typography.h2}>How much light does it get?</Text>
            <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.sm }]}>
              Pick the option closest to your space.
            </Text>
            <View style={{ marginTop: spacing.xl }}>
              {LIGHT_OPTIONS.map((l) => (
                <TouchableOpacity
                  key={l}
                  style={[styles.listOption, light === l && styles.optionTileActive]}
                  onPress={() => setLight(l)}
                >
                  <Ionicons
                    name="sunny-outline"
                    size={20}
                    color={light === l ? colors.primary : colors.textSecondary}
                  />
                  <Text
                    style={[
                      typography.bodyMedium,
                      { marginLeft: spacing.md, color: light === l ? colors.primary : colors.textPrimary },
                    ]}
                  >
                    {l}
                  </Text>
                  {light === l && (
                    <Ionicons name="checkmark-circle" size={20} color={colors.primary} style={{ marginLeft: "auto" }} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {step === 2 && (
          <>
            <Text style={typography.h2}>What's your goal?</Text>
            <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.sm }]}>
              We'll prioritize plants that match.
            </Text>
            <View style={styles.optionsGrid}>
              {GOALS.map((g) => (
                <TouchableOpacity
                  key={g}
                  style={[styles.optionTile, goal === g && styles.optionTileActive]}
                  onPress={() => setGoal(g)}
                >
                  <Ionicons
                    name="sparkles-outline"
                    size={24}
                    color={goal === g ? colors.primary : colors.textSecondary}
                  />
                  <Text
                    style={[
                      typography.bodyMedium,
                      { marginTop: spacing.sm, color: goal === g ? colors.primary : colors.textPrimary, textAlign: "center" },
                    ]}
                  >
                    {g}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {step === 3 && (
          <>
            <Text style={typography.h2}>Perfect matches for you</Text>
            <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.sm, marginBottom: spacing.lg }]}>
              Based on {location}, {light?.toLowerCase()}, and {goal?.toLowerCase()}.
            </Text>
            <View style={styles.resultsGrid}>
              {results.map((p) => (
                <TrendingPlantCard key={p.id} plant={p} size={100} />
              ))}
            </View>
          </>
        )}
      </ScrollView>

      <View style={styles.footer}>
        {step > 0 && (
          <Button
            label="Back"
            variant="outline"
            onPress={() => setStep((s) => s - 1)}
            style={{ flex: 1, marginRight: spacing.sm }}
          />
        )}
        <Button
          label={step === STEPS.length - 1 ? "Save Results" : "Next"}
          onPress={() =>
            step === STEPS.length - 1 ? router.push("/modals/choose-plants") : setStep((s) => s + 1)
          }
          disabled={!canNext}
          style={{ flex: 1, marginLeft: step > 0 ? spacing.sm : 0 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  progressRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: spacing.xl, marginBottom: spacing.sm },
  progressItem: { flexDirection: "row", alignItems: "center", flex: 1 },
  progressDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.disabled },
  progressLine: { flex: 1, height: 2, backgroundColor: colors.disabled, marginHorizontal: 4 },
  optionsGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginTop: spacing.xl },
  optionTile: {
    width: "48%",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: "center",
    paddingVertical: spacing.xl,
    marginBottom: spacing.md,
  },
  optionTileActive: { borderColor: colors.primary, backgroundColor: colors.surfaceMuted },
  listOption: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  resultsGrid: { flexDirection: "row", flexWrap: "wrap" },
  footer: {
    flexDirection: "row",
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
});
