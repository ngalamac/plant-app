import React, { useState } from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "@/theme";
import { ScreenHeader, SearchBar } from "@/components";
import { PLANTS } from "@/data/mock";

export default function ChoosePlantsModal() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const filtered = PLANTS.filter(
    (p) =>
      p.commonName.toLowerCase().includes(query.toLowerCase()) ||
      p.scientificName.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <ScreenHeader
        title="Choose Plants"
        leftLabel="Cancel"
        onLeftPress={() => router.back()}
        rightLabel="Done"
        onRightPress={() => router.back()}
      />
      <View style={{ paddingHorizontal: spacing.lg, marginBottom: spacing.md }}>
        <SearchBar value={query} onChangeText={setQuery} placeholder="Search plants" />
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(p) => p.id}
        contentContainerStyle={{ padding: spacing.lg, paddingTop: 0 }}
        renderItem={({ item }) => {
          const isSelected = selected.includes(item.id);
          return (
            <TouchableOpacity activeOpacity={0.8} onPress={() => toggle(item.id)} style={styles.row}>
              <View style={[styles.radio, isSelected && styles.radioActive]}>
                {isSelected && <Ionicons name="checkmark" size={14} color={colors.white} />}
              </View>
              <View style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.img} contentFit="cover" />
                <View style={{ flex: 1, marginLeft: spacing.md }}>
                  <Text style={[typography.h4, { color: colors.primaryDarker }]} numberOfLines={1}>
                    {item.commonName}
                  </Text>
                  <Text
                    style={[typography.caption, { color: colors.textTertiary, fontStyle: "italic", marginTop: 2 }]}
                    numberOfLines={1}
                  >
                    {item.scientificName}
                  </Text>
                </View>
                <TouchableOpacity hitSlop={8}>
                  <Ionicons name="create-outline" size={18} color={colors.textTertiary} />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", marginBottom: spacing.md },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: colors.disabled,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  radioActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  card: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.sm,
  },
  img: { width: 56, height: 56, borderRadius: radius.md },
});
