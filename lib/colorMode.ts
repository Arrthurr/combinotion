import type { ColorMode } from "@/components/graphical";

export const COLOR_MODE_PREFERENCES = ["system", "dark", "light"] as const;
export type ColorModePreference = (typeof COLOR_MODE_PREFERENCES)[number];

export const DEFAULT_COLOR_MODE_PREFERENCE: ColorModePreference = "system";
export const COLOR_MODE_STORAGE_KEY = "combinotion.color-mode";

export const COLOR_MODE_LABELS: Record<ColorModePreference, string> = {
  system: "System",
  dark: "Dark",
  light: "Light",
};

export function isColorModePreference(
  value: string | null | undefined,
): value is ColorModePreference {
  return value === "system" || value === "dark" || value === "light";
}

export function parseColorModePreference(
  value: string | null | undefined,
): ColorModePreference {
  return isColorModePreference(value) ? value : DEFAULT_COLOR_MODE_PREFERENCE;
}

export function resolveColorMode(
  preference: ColorModePreference,
  systemPrefersDark: boolean,
): ColorMode {
  if (preference === "dark") return "dark";
  if (preference === "light") return "light";
  return systemPrefersDark ? "dark" : "light";
}
