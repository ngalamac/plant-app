import { TextStyle } from "react-native";

export const typography = {
  h1: { fontSize: 28, fontWeight: "800", lineHeight: 34 } as TextStyle,
  h2: { fontSize: 22, fontWeight: "800", lineHeight: 28 } as TextStyle,
  h3: { fontSize: 19, fontWeight: "700", lineHeight: 25 } as TextStyle,
  h4: { fontSize: 17, fontWeight: "700", lineHeight: 22 } as TextStyle,
  bodyLg: { fontSize: 16, fontWeight: "400", lineHeight: 23 } as TextStyle,
  body: { fontSize: 15, fontWeight: "400", lineHeight: 21 } as TextStyle,
  bodyMedium: { fontSize: 15, fontWeight: "600", lineHeight: 21 } as TextStyle,
  caption: { fontSize: 13, fontWeight: "400", lineHeight: 18 } as TextStyle,
  captionMedium: { fontSize: 13, fontWeight: "600", lineHeight: 18 } as TextStyle,
  tiny: { fontSize: 11, fontWeight: "500", lineHeight: 14 } as TextStyle,
  button: { fontSize: 16, fontWeight: "700", lineHeight: 20 } as TextStyle,
};
