import React from "react";
import { View } from "react-native";

// This route exists only to reserve the center tab slot for the floating
// ScanFAB button. Its tabPress event is intercepted in the tab layout so
// navigating here never actually happens — pressing the FAB pushes the
// /modals/scan screen instead.
export default function ScanPlaceholder() {
  return <View />;
}
