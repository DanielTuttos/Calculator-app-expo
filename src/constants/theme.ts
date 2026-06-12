import "@/global.css";

import { Platform } from "react-native";

export const Colors = {
  darkGray: "#2D2D2D",
  lightGray: "#9B9B9B",
  orange: "#FF9427",

  textPrimary: "white",
  textSecondary: "#666666",
  background: "#000000",
} as const;

// export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    mono: "ui-monospace",
  },
  default: {
    mono: "monospace",
  },
  web: {
    mono: "var(--font-mono)",
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
