import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, gradients, radius, spacing, typography } from "@/theme";
import { Button, SectionHeader } from "@/components";
import { PLANTS } from "@/data/mock";

const PLANT_PARTS = [
  { label: "Leaf", image: PLANTS[10].image },
  { label: "Flower", image: PLANTS[4].image },
  { label: "Fruit", image: PLANTS[8].image },
];

export default function DiagnoseScreen() {
  const insets = useSafeAreaInsets();
  const byPlant = PLANTS.slice(0, 6);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={gradients.header} style={{ paddingTop: insets.top + spacing.md, paddingBottom: spacing.xxl }}>
        <View style={styles.headerRow}>
          <Text style={[typography.h1, { color: colors.white }]}>Diagnose</Text>
          <View style={{ flexDirection: "row" }}>
            <TouchableOpacity style={styles.headerIcon} onPress={() => {}}>
              <Ionicons name="chatbubble-ellipses-outline" size={22} color={colors.white} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.headerIcon}
              onPress={() => router.push("/diagnose/history")}
            >
              <Ionicons name="time-outline" size={22} color={colors.white} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.diagnoseCard}>
          <View style={styles.plantIllustrationWrap}>
            <Image source={{ uri: PLANTS[10].image }} style={styles.plantImg} contentFit="cover" />
            <View style={styles.scanRing}>
              <Ionicons name="scan-outline" size={30} color={colors.primary} />
            </View>
            <View style={[styles.floatBadge, { top: 6, right: -30, backgroundColor: colors.primary }]}>
              <Ionicons name="medkit" size={16} color={colors.white} />
            </View>
            <View style={[styles.floatBadge, { top: 62, right: -36, backgroundColor: colors.accentOrange }]}>
              <Ionicons name="bug" size={16} color={colors.white} />
            </View>
            <View style={[styles.floatBadge, { top: 118, right: -30, backgroundColor: colors.accentBlue }]}>
              <Ionicons name="water" size={16} color={colors.white} />
            </View>
          </View>
          <Text style={[typography.h4, { color: colors.primaryDarker, textAlign: "center", marginTop: spacing.lg }]}>
            Instant health checkup, diagnosis{"\n"}and treatments
          </Text>
          <Button
            label="Auto Diagnose"
            icon="camera"
            onPress={() => router.push("/modals/scan?mode=diagnose")}
            style={{ marginTop: spacing.lg }}
          />
        </View>
      </LinearGradient>

      <View style={{ padding: spacing.lg }}>
        <SectionHeader
          title="Explore by Plant"
          onActionPress={() => {}}
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: spacing.xl }}>
          {byPlant.map((p) => (
            <TouchableOpacity
              key={p.id}
              activeOpacity={0.85}
              style={{ width: 130, marginRight: spacing.md }}
              onPress={() => router.push(`/plant/${p.id}`)}
            >
              <Image source={{ uri: p.image }} style={styles.explorePlantImg} contentFit="cover" />
              <View style={styles.explorePlantLabel}>
                <Text style={[typography.bodyMedium, { color: colors.primaryDarker }]} numberOfLines={1}>
                  {p.commonName}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <SectionHeader title="Explore by Plant Part" />
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          {PLANT_PARTS.map((part) => (
            <TouchableOpacity key={part.label} activeOpacity={0.85} style={styles.partTile}>
              <Image source={{ uri: part.image }} style={StyleSheet.absoluteFill} contentFit="cover" />
              <View style={styles.partOverlay} />
              <Text style={styles.partLabel}>{part.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
  },
  headerIcon: { width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  diagnoseCard: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: "center",
  },
  plantIllustrationWrap: { width: 200, height: 170, alignItems: "center", justifyContent: "center" },
  plantImg: { width: 160, height: 160, borderRadius: radius.lg },
  scanRing: {
    position: "absolute",
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: "rgba(255,255,255,0.85)",
    alignItems: "center",
    justifyContent: "center",
  },
  floatBadge: {
    position: "absolute",
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  explorePlantImg: { width: 130, height: 100, borderRadius: radius.md },
  explorePlantLabel: { paddingVertical: spacing.sm },
  partTile: {
    width: "31%",
    height: 90,
    borderRadius: radius.md,
    overflow: "hidden",
    justifyContent: "flex-end",
  },
  partOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(9,26,19,0.3)" },
  partLabel: { color: colors.white, fontWeight: "700", padding: spacing.sm },
});
