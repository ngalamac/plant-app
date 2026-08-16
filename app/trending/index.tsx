import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "@/theme";
import { ScreenHeader, Tag } from "@/components";
import { COMMUNITY_POSTS, PLANTS } from "@/data/mock";

// Combine community posts with a few extra plants so the grid feels full.
const FEED = [
  ...COMMUNITY_POSTS,
  ...PLANTS.filter((p) => !p.tag).map((p, i) => ({
    id: `extra-${p.id}`,
    user: { name: "Community", avatar: `https://picsum.photos/seed/user${i}/100/100` },
    plant: p,
    caption: "",
    likes: 12 + i * 5,
    comments: 1 + i,
    tag: undefined,
  })),
];

export default function TrendingScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <ScreenHeader title="Trending in Vietnam" />
      <FlatList
        data={FEED}
        keyExtractor={(p) => p.id}
        numColumns={2}
        contentContainerStyle={{ padding: spacing.lg }}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.card}
            onPress={() => router.push(`/plant/${item.plant.id}`)}
          >
            <View style={{ borderRadius: radius.md, overflow: "hidden" }}>
              <Image source={{ uri: item.plant.image }} style={styles.img} contentFit="cover" />
              {item.tag && (
                <View style={styles.tagPos}>
                  <Tag kind={item.tag as any} />
                </View>
              )}
            </View>
            <Text style={[typography.bodyMedium, { marginTop: spacing.sm }]} numberOfLines={1}>
              {item.plant.commonName}
            </Text>
            <View style={styles.metaRow}>
              <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
              <Text style={[typography.caption, { color: colors.textTertiary, marginLeft: 6, flex: 1 }]} numberOfLines={1}>
                {item.user.name}
              </Text>
              <Ionicons name="heart-outline" size={14} color={colors.textTertiary} />
              <Text style={[typography.tiny, { color: colors.textTertiary, marginLeft: 3 }]}>
                {item.likes}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: { width: "48%", marginBottom: spacing.lg },
  img: { width: "100%", aspectRatio: 1 },
  tagPos: { position: "absolute", top: 8, left: 8 },
  metaRow: { flexDirection: "row", alignItems: "center", marginTop: 6 },
  avatar: { width: 18, height: 18, borderRadius: 9 },
});
