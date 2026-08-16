import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { gradients, colors, shadow } from "@/theme";

export function ScanFAB() {
  return (
    <View style={styles.wrap} pointerEvents="box-none">
      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.ring}
        onPress={() => router.push("/modals/scan")}
      >
        <LinearGradient colors={gradients.button} style={styles.circle}>
          <Ionicons name="camera" size={26} color={colors.white} />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "absolute",
    alignSelf: "center",
    top: -22,
    alignItems: "center",
  },
  ring: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
    ...shadow.floating,
  },
  circle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
  },
});
