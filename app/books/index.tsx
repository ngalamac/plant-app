import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "@/theme";
import { ScreenHeader } from "@/components";
import { PLANTS } from "@/data/mock";

const BOOKS = [
  { id: "b1", title: "Houseplant Basics", unlocked: true, cover: PLANTS[9].image, chapters: 8 },
  { id: "b2", title: "Flowering Plants 101", unlocked: false, cover: PLANTS[4].image, chapters: 12 },
  { id: "b3", title: "Growing Vegetables at Home", unlocked: false, cover: PLANTS[8].image, chapters: 10 },
  { id: "b4", title: "Diagnosing Plant Diseases", unlocked: false, cover: PLANTS[2].image, chapters: 6 },
];

export default function BooksScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <ScreenHeader title="Books" />
      <FlatList
        data={BOOKS}
        keyExtractor={(b) => b.id}
        numColumns={2}
        contentContainerStyle={{ padding: spacing.lg }}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => (
          <TouchableOpacity activeOpacity={0.85} style={styles.card}>
            <View style={{ borderRadius: radius.md, overflow: "hidden" }}>
              <Image source={{ uri: item.cover }} style={styles.cover} contentFit="cover" />
              {!item.unlocked && (
                <View style={styles.lockOverlay}>
                  <Ionicons name="lock-closed" size={22} color={colors.white} />
                </View>
              )}
            </View>
            <Text style={[typography.bodyMedium, { marginTop: spacing.sm }]} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={[typography.caption, { color: colors.textTertiary, marginTop: 2 }]}>
              {item.chapters} chapters
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: { width: "48%", marginBottom: spacing.lg },
  cover: { width: "100%", aspectRatio: 0.72 },
  lockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(9,26,19,0.45)",
    alignItems: "center",
    justifyContent: "center",
  },
});
