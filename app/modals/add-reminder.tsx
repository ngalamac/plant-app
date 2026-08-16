import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors, radius, spacing, typography } from "@/theme";
import { Button } from "@/components";

const TASKS = [
  { key: "water", label: "Water", icon: "water" as const, color: colors.accentBlue },
  { key: "fertilize", label: "Fertilization", icon: "flask" as const, color: colors.primary },
];

const FREQUENCIES = ["None", "Daily", "Every 3 days", "Weekly", "Bi-weekly", "Monthly"];

export default function AddReminderModal() {
  const [freq, setFreq] = useState<Record<string, string>>({ water: "None", fertilize: "None" });
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <Pressable style={styles.backdrop} onPress={() => router.back()}>
      <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
        <Text style={[typography.h3, { textAlign: "center" }]}>Johnny jump up</Text>

        <View style={{ marginTop: spacing.lg }}>
          {TASKS.map((task) => (
            <View key={task.key}>
              <TouchableOpacity
                style={styles.taskRow}
                onPress={() => setExpanded(expanded === task.key ? null : task.key)}
              >
                <View style={styles.taskLeft}>
                  <Ionicons name={task.icon} size={18} color={task.color} />
                  <Text style={[typography.body, { marginLeft: spacing.md }]}>{task.label}</Text>
                </View>
                <View style={styles.taskRight}>
                  <Text style={[typography.body, { color: colors.primary }]}>{freq[task.key]}</Text>
                  <Ionicons
                    name={expanded === task.key ? "chevron-up" : "chevron-forward"}
                    size={16}
                    color={colors.primary}
                    style={{ marginLeft: 4 }}
                  />
                </View>
              </TouchableOpacity>
              {expanded === task.key && (
                <View style={styles.freqList}>
                  {FREQUENCIES.map((f) => (
                    <TouchableOpacity
                      key={f}
                      style={styles.freqRow}
                      onPress={() => {
                        setFreq((s) => ({ ...s, [task.key]: f }));
                        setExpanded(null);
                      }}
                    >
                      <Text
                        style={[
                          typography.body,
                          { color: freq[task.key] === f ? colors.primary : colors.textSecondary },
                        ]}
                      >
                        {f}
                      </Text>
                      {freq[task.key] === f && (
                        <Ionicons name="checkmark" size={16} color={colors.primary} />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              )}
              <View style={styles.taskDivider} />
            </View>
          ))}
        </View>

        <Button label="Done" onPress={() => router.back()} style={{ marginTop: spacing.xl }} />
        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: spacing.md, alignItems: "center" }}>
          <Text style={[typography.bodyMedium, { color: colors.textSecondary }]}>Cancel</Text>
        </TouchableOpacity>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(9,26,19,0.55)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.xxl,
  },
  sheet: {
    width: "100%",
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl,
  },
  taskRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: spacing.md },
  taskLeft: { flexDirection: "row", alignItems: "center" },
  taskRight: { flexDirection: "row", alignItems: "center" },
  taskDivider: { height: 1, backgroundColor: colors.divider },
  freqList: { paddingBottom: spacing.sm },
  freqRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: spacing.sm,
    paddingLeft: spacing.xl,
  },
});
