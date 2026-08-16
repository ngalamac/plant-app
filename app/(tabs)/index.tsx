import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, spacing, typography, radius } from "@/theme";
import { SearchBar, SectionHeader, Card } from "@/components";
import { TrendingPlantCard, ExploreTile } from "@/components/PlantCard";
import { PLANTS, EXPLORE_TILES, WEATHER, COMMUNITY_POSTS } from "@/data/mock";

const QUICK_ACTIONS: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  bg: string;
  route: string;
}[] = [
  { label: "Identify", icon: "camera", bg: "#2FBF8F", route: "/modals/scan" },
  { label: "Diagnose", icon: "medkit", bg: "#F4A73D", route: "/(tabs)/diagnose" },
  { label: "Reminders", icon: "alarm", bg: "#4FA6E8", route: "/reminders" },
  { label: "My Garden", icon: "leaf", bg: "#2FBF8F", route: "/(tabs)/garden" },
];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const trending = COMMUNITY_POSTS.slice(0, 4).map((p) => p.plant);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={{ paddingTop: insets.top + spacing.sm, paddingHorizontal: spacing.lg }}>
        {/* Location + weather */}
        <View style={styles.topRow}>
          <TouchableOpacity style={styles.locationRow} activeOpacity={0.7}>
            <Ionicons name="location" size={16} color={colors.primary} />
            <Text style={[typography.bodyMedium, { marginLeft: 4 }]}>{WEATHER.location}</Text>
            <Ionicons name="chevron-down" size={16} color={colors.textSecondary} />
          </TouchableOpacity>
          <View style={styles.weatherRow}>
            <Text style={[typography.bodyMedium]}>{WEATHER.tempC}°C</Text>
            <Text style={[typography.caption, { color: colors.textTertiary, marginLeft: 4 }]}>
              ({WEATHER.lowC}°C~{WEATHER.highC}°C)
            </Text>
            <Ionicons name="rainy" size={20} color={colors.accentBlue} style={{ marginLeft: 6 }} />
          </View>
        </View>

        <SearchBar
          editable={false}
          onPress={() => router.push("/(tabs)/diagnose")}
          style={{ marginTop: spacing.lg }}
        />

        {/* Quick actions */}
        <View style={styles.actionsRow}>
          {QUICK_ACTIONS.map((a) => (
            <TouchableOpacity
              key={a.label}
              style={styles.actionItem}
              activeOpacity={0.75}
              onPress={() => router.push(a.route as any)}
            >
              <View style={[styles.actionIcon, { backgroundColor: a.bg }]}>
                <Ionicons name={a.icon} size={26} color={colors.white} />
              </View>
              <Text style={[typography.caption, { marginTop: spacing.sm, color: colors.textPrimary }]}>
                {a.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.divider} />

      {/* Trending */}
      <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.lg }}>
        <SectionHeader
          title="Trending in Vietnam"
          showMore
          onMorePress={() => router.push("/trending")}
        />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: spacing.lg, paddingRight: spacing.md }}
      >
        {trending.map((p) => (
          <TrendingPlantCard key={p.id} plant={p} />
        ))}
        <TouchableOpacity
          style={styles.viewAllCard}
          activeOpacity={0.8}
          onPress={() => router.push("/trending")}
        >
          <View style={styles.viewAllCircle}>
            <Ionicons name="arrow-forward" size={20} color={colors.primary} />
          </View>
          <Text style={[typography.bodyMedium, { color: colors.primary, marginTop: spacing.sm }]}>
            View All
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={[styles.divider, { marginTop: spacing.xl }]} />

      {/* Explore */}
      <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.lg }}>
        <SectionHeader title="Explore in Vietnam" showMore />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: spacing.lg }}
      >
        {EXPLORE_TILES.map((t) => (
          <ExploreTile key={t.id} title={t.title} image={t.image} />
        ))}
      </ScrollView>

      {/* Plant finder promo */}
      <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.xl }}>
        <Card style={styles.finderCard}>
          <View style={styles.finderBadge}>
            <Ionicons name="thumbs-up" size={22} color={colors.white} />
          </View>
          <View style={{ flex: 1, marginLeft: spacing.md }}>
            <Text style={[typography.h4, { color: colors.primaryDarker }]}>Plant Finder</Text>
            <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
              Choose the perfect plants for you!
            </Text>
          </View>
          <TouchableOpacity onPress={() => router.push("/plant-finder")} hitSlop={8}>
            <Ionicons name="arrow-forward" size={20} color={colors.primaryDarker} />
          </TouchableOpacity>
        </Card>
      </View>

      {/* Care tip of the day */}
      <View style={{ paddingHorizontal: spacing.lg, marginTop: spacing.xl }}>
        <SectionHeader title="Flower of the Week" />
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => router.push(`/plant/${PLANTS[4].id}`)}
        >
          <Card noShadow padded={false} style={{ overflow: "hidden" }}>
            <Image
              source={{ uri: PLANTS[4].image }}
              style={{ width: "100%", height: 180 }}
              contentFit="cover"
            />
            <View style={{ padding: spacing.lg }}>
              <Text style={typography.h4}>{PLANTS[4].commonName}</Text>
              <Text style={[typography.caption, { color: colors.textTertiary, fontStyle: "italic", marginTop: 2 }]}>
                {PLANTS[4].scientificName}
              </Text>
              <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.sm }]} numberOfLines={2}>
                {PLANTS[4].description}
              </Text>
            </View>
          </Card>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  locationRow: { flexDirection: "row", alignItems: "center" },
  weatherRow: { flexDirection: "row", alignItems: "center" },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
  },
  actionItem: { alignItems: "center", width: 72 },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  divider: { height: 8, backgroundColor: colors.surfaceSunken },
  viewAllCard: {
    width: 100,
    height: 148,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.lg,
  },
  viewAllCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  finderCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
  },
  finderBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
});
