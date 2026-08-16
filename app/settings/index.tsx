import React, { useState } from "react";
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radius, spacing, typography } from "@/theme";
import { Card, ScreenHeader } from "@/components";

function SettingsRow({
  icon,
  label,
  value,
  onPress,
  toggle,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  onPress?: () => void;
  toggle?: { value: boolean; onValueChange: (v: boolean) => void };
}) {
  return (
    <TouchableOpacity style={styles.row} activeOpacity={toggle ? 1 : 0.7} onPress={onPress}>
      <Ionicons name={icon} size={20} color={colors.textSecondary} />
      <Text style={[typography.body, { flex: 1, marginLeft: spacing.md }]}>{label}</Text>
      {toggle ? (
        <Switch
          value={toggle.value}
          onValueChange={toggle.onValueChange}
          trackColor={{ false: colors.disabled, true: colors.primary }}
        />
      ) : (
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {value && (
            <Text style={[typography.caption, { color: colors.textTertiary, marginRight: 6 }]}>
              {value}
            </Text>
          )}
          <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
        </View>
      )}
    </TouchableOpacity>
  );
}

export default function SettingsScreen() {
  const [push, setPush] = useState(true);
  const [reminders, setReminders] = useState(true);
  const [metric, setMetric] = useState(true);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={["top"]}>
      <ScreenHeader title="Settings" />
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <Text style={[typography.captionMedium, styles.groupLabel]}>ACCOUNT</Text>
        <Card padded={false}>
          <SettingsRow icon="person-outline" label="Edit Profile" onPress={() => {}} />
          <View style={styles.divider} />
          <SettingsRow icon="mail-outline" label="Email" value="you@example.com" onPress={() => {}} />
          <View style={styles.divider} />
          <SettingsRow icon="lock-closed-outline" label="Privacy" onPress={() => {}} />
        </Card>

        <Text style={[typography.captionMedium, styles.groupLabel]}>PREFERENCES</Text>
        <Card padded={false}>
          <SettingsRow
            icon="notifications-outline"
            label="Push Notifications"
            toggle={{ value: push, onValueChange: setPush }}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon="alarm-outline"
            label="Care Reminders"
            toggle={{ value: reminders, onValueChange: setReminders }}
          />
          <View style={styles.divider} />
          <SettingsRow
            icon="thermometer-outline"
            label="Use Metric Units"
            toggle={{ value: metric, onValueChange: setMetric }}
          />
          <View style={styles.divider} />
          <SettingsRow icon="language-outline" label="Language" value="English" onPress={() => {}} />
        </Card>

        <Text style={[typography.captionMedium, styles.groupLabel]}>SUPPORT</Text>
        <Card padded={false}>
          <SettingsRow icon="help-circle-outline" label="Help Center" onPress={() => {}} />
          <View style={styles.divider} />
          <SettingsRow icon="star-outline" label="Rate LeafWise" onPress={() => {}} />
          <View style={styles.divider} />
          <SettingsRow icon="document-text-outline" label="Terms & Privacy Policy" onPress={() => {}} />
        </Card>

        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={[typography.bodyMedium, { color: colors.danger }]}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  groupLabel: { color: colors.textTertiary, marginTop: spacing.xl, marginBottom: spacing.sm, marginLeft: spacing.xs },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: spacing.md + 2, paddingHorizontal: spacing.lg },
  divider: { height: 1, backgroundColor: colors.divider, marginLeft: spacing.lg + 32 },
  logoutBtn: { alignItems: "center", paddingVertical: spacing.xl },
});
