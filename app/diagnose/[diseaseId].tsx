import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "@/theme";
import { Button, Card } from "@/components";
import { getDiseaseById } from "@/data/mock";

type TabKey = "overview" | "symptom" | "causes";

export default function DiseaseDetailScreen() {
  const { diseaseId } = useLocalSearchParams<{ diseaseId: string }>();
  const disease = getDiseaseById(diseaseId) ?? getDiseaseById("dis1")!;
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<TabKey>("overview");

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
        <View style={styles.imageWrap}>
          <Image source={{ uri: disease.image }} style={styles.img} contentFit="cover" />
          <View style={styles.scanBox} />
          <TouchableOpacity
            style={[styles.backBtn, { top: insets.top + spacing.sm }]}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={22} color={colors.white} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.moreBtn, { top: insets.top + spacing.sm }]}>
            <Ionicons name="ellipsis-horizontal" size={20} color={colors.white} />
          </TouchableOpacity>
        </View>

        <View style={styles.body}>
          <Card style={styles.summaryCard}>
            <Text style={{ fontSize: 28 }}>🥀</Text>
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <Text style={[typography.h3, { color: colors.accentOrange }]}>{disease.name}</Text>
              <Text style={[typography.body, { color: "#8A5A2A", marginTop: spacing.sm }]}>
                {disease.summary}
              </Text>
              <Text style={[typography.tiny, { color: colors.textTertiary, marginTop: spacing.md }]}>
                * The result is auto diagnosed, please make sure your plant problem is the same as
                the symptom described above before taking any action.
              </Text>
            </View>
          </Card>

          <View style={styles.tabRow}>
            {(["overview", "symptom", "causes"] as TabKey[]).map((t) => (
              <TouchableOpacity
                key={t}
                onPress={() => setTab(t)}
                style={[styles.tabPill, tab === t && styles.tabPillActive]}
              >
                <Text
                  style={[
                    typography.bodyMedium,
                    { color: tab === t ? colors.white : colors.textSecondary },
                  ]}
                >
                  {t[0].toUpperCase() + t.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {tab === "overview" && (
            <>
              <Text style={[typography.h4, { marginTop: spacing.xl }]}>Overview</Text>
              <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.sm }]}>
                {disease.overview}
              </Text>
            </>
          )}
          {tab === "symptom" && (
            <>
              <Text style={[typography.h4, { marginTop: spacing.xl, marginBottom: spacing.sm }]}>
                Symptoms
              </Text>
              {disease.symptoms.map((s, i) => (
                <View key={i} style={styles.bulletRow}>
                  <View style={styles.bulletDot} />
                  <Text style={[typography.body, { color: colors.textSecondary, flex: 1 }]}>{s}</Text>
                </View>
              ))}
            </>
          )}
          {tab === "causes" && (
            <>
              <Text style={[typography.h4, { marginTop: spacing.xl, marginBottom: spacing.sm }]}>
                Causes
              </Text>
              {disease.causes.map((s, i) => (
                <View key={i} style={styles.bulletRow}>
                  <View style={styles.bulletDot} />
                  <Text style={[typography.body, { color: colors.textSecondary, flex: 1 }]}>{s}</Text>
                </View>
              ))}
            </>
          )}
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + spacing.sm }]}>
        <Button
          label="Revive Plan"
          variant="dark"
          onPress={() => router.push("/diagnose/revive-plan")}
          style={{ flex: 1, marginRight: spacing.sm }}
        />
        <Button label="Ask Expert" variant="outline" onPress={() => {}} style={{ flex: 1, marginLeft: spacing.sm }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  imageWrap: { height: 280 },
  img: { width: "100%", height: "100%" },
  scanBox: {
    position: "absolute",
    top: 30,
    left: 20,
    width: 140,
    height: 160,
    borderWidth: 2,
    borderColor: colors.danger,
    borderRadius: radius.sm,
  },
  backBtn: {
    position: "absolute",
    left: spacing.lg,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(9,26,19,0.4)",
    alignItems: "center",
    justifyContent: "center",
  },
  moreBtn: {
    position: "absolute",
    right: spacing.lg,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(9,26,19,0.4)",
    alignItems: "center",
    justifyContent: "center",
  },
  body: { padding: spacing.lg },
  summaryCard: {
    flexDirection: "row",
    backgroundColor: "#FFF6EA",
    marginTop: -40,
  },
  tabRow: { flexDirection: "row", backgroundColor: colors.surfaceMuted, borderRadius: radius.pill, padding: 4, marginTop: spacing.xl },
  tabPill: { flex: 1, paddingVertical: 10, borderRadius: radius.pill, alignItems: "center" },
  tabPillActive: { backgroundColor: colors.primary },
  bulletRow: { flexDirection: "row", marginBottom: spacing.md },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginTop: 8,
    marginRight: spacing.md,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
