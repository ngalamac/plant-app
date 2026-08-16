import React from "react";
import { StyleSheet, Text, TouchableOpacity, View, Dimensions } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors, radius, spacing, typography } from "@/theme";
import { Plant } from "@/types";
import { Tag } from "./Tag";

const { width } = Dimensions.get("window");

// Vertical card used in "Trending" / "Explore by Plant" rows
export function TrendingPlantCard({ plant, size = 148 }: { plant: Plant; size?: number }) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => router.push(`/plant/${plant.id}`)}
      style={{ width: size, marginRight: spacing.md }}
    >
      <View style={{ width: size, height: size, borderRadius: radius.lg, overflow: "hidden" }}>
        <Image source={{ uri: plant.image }} style={StyleSheet.absoluteFill} contentFit="cover" />
        {plant.tag && (
          <View style={styles.tagPos}>
            <Tag kind={plant.tag} />
          </View>
        )}
      </View>
      <Text style={[typography.bodyMedium, styles.cardLabel]} numberOfLines={1}>
        {plant.commonName}
      </Text>
    </TouchableOpacity>
  );
}

// Rounded rectangular explore tile with title overlay
export function ExploreTile({
  title,
  image,
  size = (width - spacing.lg * 2 - spacing.md * 2) / 2.3,
  onPress,
}: {
  title: string;
  image: string;
  size?: number;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={{ width: size, height: size * 0.78, marginRight: spacing.md, borderRadius: radius.lg, overflow: "hidden" }}
    >
      <Image source={{ uri: image }} style={StyleSheet.absoluteFill} contentFit="cover" />
      <View style={styles.overlay} />
      <Text style={styles.tileTitle} numberOfLines={2}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

// Full-width row card used in My Garden collection lists
export function CollectionCard({
  name,
  count,
  images,
  reminderSummary,
  onPress,
  onMorePress,
}: {
  name: string;
  count: number;
  images: string[];
  reminderSummary?: string;
  onPress?: () => void;
  onMorePress?: () => void;
}) {
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={styles.collectionCard}>
      <View style={styles.collectionImages}>
        <Image source={{ uri: images[0] }} style={styles.collectionImgLg} contentFit="cover" />
        <View style={{ marginLeft: 3 }}>
          {images[1] && (
            <Image source={{ uri: images[1] }} style={styles.collectionImgSm} contentFit="cover" />
          )}
          {images[2] && (
            <Image
              source={{ uri: images[2] }}
              style={[styles.collectionImgSm, { marginTop: 3 }]}
              contentFit="cover"
            />
          )}
        </View>
      </View>
      <View style={{ flex: 1, marginLeft: spacing.md }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
          <Text style={[typography.h4, { color: colors.primaryDarker }]}>{name}</Text>
          <TouchableOpacity onPress={onMorePress} hitSlop={8}>
            <Ionicons name="ellipsis-horizontal" size={18} color={colors.textTertiary} />
          </TouchableOpacity>
        </View>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: 4 }]}>
          {count} plants
        </Text>
        <Text style={[typography.caption, { color: colors.textTertiary, marginTop: spacing.md }]}>
          {reminderSummary || "No reminders"}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

// Row used inside a collection detail (plant list item with actions)
export function PlantRow({
  plant,
  onPress,
  right,
}: {
  plant: Plant;
  onPress?: () => void;
  right?: React.ReactNode;
}) {
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.plantRow}>
      <Image source={{ uri: plant.image }} style={styles.plantRowImg} contentFit="cover" />
      <View style={{ flex: 1, marginLeft: spacing.md }}>
        <Text style={[typography.h4, { color: colors.primaryDarker }]} numberOfLines={1}>
          {plant.commonName}
        </Text>
        <Text style={[typography.caption, { color: colors.textTertiary, fontStyle: "italic", marginTop: 2 }]} numberOfLines={1}>
          {plant.scientificName}
        </Text>
      </View>
      {right}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tagPos: { position: "absolute", top: 8, left: 8 },
  cardLabel: { marginTop: spacing.sm, color: colors.textPrimary },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(10,30,20,0.28)",
  },
  tileTitle: {
    position: "absolute",
    bottom: spacing.md,
    left: spacing.md,
    right: spacing.md,
    color: colors.white,
    fontSize: 16,
    fontWeight: "800",
  },
  collectionCard: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  collectionImages: { flexDirection: "row" },
  collectionImgLg: { width: 76, height: 92, borderRadius: radius.md },
  collectionImgSm: { width: 50, height: 44.5, borderRadius: radius.sm },
  plantRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.sm,
    marginBottom: spacing.md,
  },
  plantRowImg: { width: 64, height: 64, borderRadius: radius.md },
});
