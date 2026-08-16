import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "@/theme";
import { ScreenHeader } from "@/components";
import { REMINDERS } from "@/data/mock";

const NOTIFICATIONS = [
  {
    id: "n1",
    icon: "water" as const,
    color: colors.accentBlue,
    title: "Time to water your Johnny jump up",
    time: "8:00 AM",
    image: REMINDERS[0].plantImage,
  },
  {
    id: "n2",
    icon: "medkit" as const,
    color: colors.accentOrange,
    title: "Your Tomato may have early blight — tap to diagnose",
    time: "Yesterday",
    image: REMINDERS[3].plantImage,
  },
  {
    id: "n3",
    icon: "heart" as const,
    color: colors.danger,
    title: "Mai Nguyen liked your Chinese hibiscus post",
    time: "2 days ago",
    image: REMINDERS[2].plantImage,
  },
  {
    id: "n4",
    icon: "flask" as const,
    color: colors.primary,
    title: "Fertilizer reminder for Pink calla lily",
    time: "3 days ago",
    image: REMINDERS[2].plantImage,
  },
];

export default function NotificationsScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <ScreenHeader title="Notifications" rightIcon="checkmark-done-outline" onRightPress={() => {}} />
      <FlatList
        data={NOTIFICATIONS}
        keyExtractor={(n) => n.id}
        contentContainerStyle={{ padding: spacing.lg }}
        renderItem={({ item }) => (
          <TouchableOpacity activeOpacity={0.8} style={styles.row}>
            <View style={[styles.iconWrap, { backgroundColor: item.color }]}>
              <Ionicons name={item.icon} size={18} color={colors.white} />
            </View>
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <Text style={typography.body}>{item.title}</Text>
              <Text style={[typography.caption, { color: colors.textTertiary, marginTop: 4 }]}>
                {item.time}
              </Text>
            </View>
            <Image source={{ uri: item.image }} style={styles.thumb} contentFit="cover" />
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  thumb: { width: 40, height: 40, borderRadius: radius.sm, marginLeft: spacing.sm },
});
