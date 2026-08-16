import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, gradients, radius, spacing, typography } from "@/theme";
import { Card } from "@/components";

const SERVICES: { label: string; icon: keyof typeof Ionicons.glyphMap; route?: string }[] = [
  { label: "Reminders", icon: "alarm-outline", route: "/reminders" },
  { label: "Light Meter", icon: "sunny-outline" },
];

const IDENTIFY_TILES: { label: string; icon: keyof typeof Ionicons.glyphMap; badge?: string }[] = [
  { label: "Allergen Identification", icon: "flower-outline", badge: "New" },
  { label: "Weeds Identification", icon: "leaf-outline" },
  { label: "Toxic Plant Identification", icon: "warning-outline" },
  { label: "Tree Identification", icon: "git-branch-outline" },
];

const ACCOUNT_ROWS: { label: string; icon: keyof typeof Ionicons.glyphMap; route?: string }[] = [
  { label: "Notifications", icon: "notifications-outline", route: "/notifications" },
  { label: "Settings", icon: "settings-outline", route: "/settings" },
  { label: "Help & Feedback", icon: "help-circle-outline" },
  { label: "About LeafWise", icon: "information-circle-outline" },
];

export default function MoreScreen() {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={gradients.header} style={{ paddingTop: insets.top + spacing.sm, paddingBottom: spacing.xxl }}>
        <View style={styles.headerRow}>
          <Text style={[typography.h1, { color: colors.white }]}>More</Text>
          <TouchableOpacity onPress={() => router.push("/settings")} hitSlop={8}>
            <Ionicons name="settings-outline" size={24} color={colors.white} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity activeOpacity={0.85} onPress={() => router.push("/books")}>
          <Card style={styles.booksCard}>
            <View style={styles.booksIcon}>
              <Ionicons name="book" size={22} color={colors.white} />
            </View>
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <Text style={typography.h4}>Books</Text>
              <Text style={[typography.caption, { color: colors.textTertiary, marginTop: 2 }]}>
                1 book unlocked
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
          </Card>
        </TouchableOpacity>
      </LinearGradient>

      <View style={{ padding: spacing.lg }}>
        <Text style={[typography.h4, { marginBottom: spacing.md }]}>More Services</Text>
        <TouchableOpacity activeOpacity={0.85} onPress={() => router.push("/plant-finder")}>
          <LinearGradient
            colors={gradients.finder}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.finderPromo}
          >
            <Ionicons name="flower" size={30} color={colors.primaryDarker} />
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <Text style={[typography.h4, { color: colors.primaryDarker }]}>Plant Finder</Text>
              <Text style={[typography.caption, { color: colors.primaryDarker, marginTop: 2 }]}>
                Choose the perfect plants for you!
              </Text>
            </View>
            <Ionicons name="arrow-forward" size={20} color={colors.primaryDarker} />
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.grid2}>
          {SERVICES.map((s) => (
            <TouchableOpacity
              key={s.label}
              style={styles.gridCard}
              activeOpacity={0.85}
              onPress={() => s.route && router.push(s.route as any)}
            >
              <View style={styles.gridIconWrap}>
                <Ionicons name={s.icon} size={26} color={colors.primary} />
              </View>
              <Text style={[typography.bodyMedium, { color: colors.primaryDarker, marginTop: spacing.sm }]}>
                {s.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[typography.h4, { marginTop: spacing.xl, marginBottom: spacing.md }]}>
          Explore by Identifying
        </Text>
        <View style={styles.grid2}>
          {IDENTIFY_TILES.map((t) => (
            <TouchableOpacity key={t.label} style={styles.gridCard} activeOpacity={0.85}>
              {t.badge && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{t.badge}</Text>
                </View>
              )}
              <View style={styles.gridIconWrap}>
                <Ionicons name={t.icon} size={26} color={colors.primary} />
              </View>
              <Text style={[typography.bodyMedium, { color: colors.primaryDarker, marginTop: spacing.sm, textAlign: "center" }]}>
                {t.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[typography.h4, { marginTop: spacing.xl, marginBottom: spacing.md }]}>Account</Text>
        <Card padded={false}>
          {ACCOUNT_ROWS.map((row, i) => (
            <TouchableOpacity
              key={row.label}
              style={[styles.accountRow, i !== ACCOUNT_ROWS.length - 1 && styles.accountRowBorder]}
              activeOpacity={0.7}
              onPress={() => row.route && router.push(row.route as any)}
            >
              <Ionicons name={row.icon} size={20} color={colors.textSecondary} />
              <Text style={[typography.body, { flex: 1, marginLeft: spacing.md }]}>{row.label}</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
            </TouchableOpacity>
          ))}
        </Card>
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
    marginBottom: spacing.lg,
  },
  booksCard: { flexDirection: "row", alignItems: "center", marginHorizontal: spacing.lg },
  booksIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: "#5AA469",
    alignItems: "center",
    justifyContent: "center",
  },
  finderPromo: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  grid2: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  gridCard: {
    width: "48%",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingVertical: spacing.xl,
    alignItems: "center",
    marginBottom: spacing.md,
  },
  gridIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: colors.accentOrange,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.pill,
  },
  badgeText: { color: colors.white, fontSize: 10, fontWeight: "700" },
  accountRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.md + 2,
    paddingHorizontal: spacing.lg,
  },
  accountRowBorder: { borderBottomWidth: 1, borderBottomColor: colors.divider },
});
