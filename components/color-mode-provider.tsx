"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { GraphicalProvider, theme, type ColorMode } from "@/components/graphical";
import { previewCssVariables } from "@/components/graphical/lib/theme-model";
import {
  COLOR_MODE_STORAGE_KEY,
  DEFAULT_COLOR_MODE_PREFERENCE,
  parseColorModePreference,
  resolveColorMode,
  type ColorModePreference,
} from "@/lib/colorMode";

type ColorModeContextValue = {
  preference: ColorModePreference;
  colorMode: ColorMode;
  setPreference: (preference: ColorModePreference) => void;
};

const ColorModeContext = createContext<ColorModeContextValue | null>(null);

function readStoredPreference() {
  try {
    return parseColorModePreference(
      localStorage.getItem(COLOR_MODE_STORAGE_KEY),
    );
  } catch {
    return DEFAULT_COLOR_MODE_PREFERENCE;
  }
}

function writeStoredPreference(preference: ColorModePreference) {
  try {
    localStorage.setItem(COLOR_MODE_STORAGE_KEY, preference);
  } catch {
    // Private browsing can block storage; the in-memory choice still applies.
  }
}

function applyDocumentMode(
  preference: ColorModePreference,
  colorMode: ColorMode,
) {
  const root = document.documentElement;
  const variables = previewCssVariables(theme.theme, colorMode);
  for (const [name, value] of Object.entries(variables)) {
    if (value === undefined || value === null) continue;
    root.style.setProperty(name, String(value));
  }
  root.style.colorScheme = colorMode;
  root.setAttribute("data-color-preference", preference);
  root.setAttribute("data-color-mode", colorMode);
}

export function ColorModeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ColorModePreference>(
    DEFAULT_COLOR_MODE_PREFERENCE,
  );
  const [systemPrefersDark, setSystemPrefersDark] = useState(false);

  useLayoutEffect(() => {
    const stored = readStoredPreference();
    setPreferenceState(stored);

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    setSystemPrefersDark(media.matches);
    const onChange = () => setSystemPrefersDark(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const colorMode = resolveColorMode(preference, systemPrefersDark);

  useLayoutEffect(() => {
    applyDocumentMode(preference, colorMode);
  }, [preference, colorMode]);

  const setPreference = useCallback((next: ColorModePreference) => {
    setPreferenceState(next);
    writeStoredPreference(next);
  }, []);

  const value = useMemo(
    () => ({ preference, colorMode, setPreference }),
    [preference, colorMode, setPreference],
  );

  return (
    <ColorModeContext value={value}>
      <GraphicalProvider document={theme} colorMode={colorMode}>
        {children}
      </GraphicalProvider>
    </ColorModeContext>
  );
}

export function useColorMode() {
  const value = useContext(ColorModeContext);
  if (!value) {
    throw new Error("useColorMode requires ColorModeProvider");
  }
  return value;
}
