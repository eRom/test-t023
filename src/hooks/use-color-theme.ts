"use client";

import { useTheme } from "next-themes";
import { useColorThemeContext } from "@/providers/theme-provider";
import type { ThemeConfig } from "@/config/themes";

export interface UseColorThemeReturn {
  colorTheme: ThemeConfig;
  setColorTheme: (themeId: string) => Promise<void>;
  availableThemes: ThemeConfig[];
  isThemeLoading: boolean;
  mode: string | undefined;
  setMode: (theme: string) => void;
  systemTheme: string | undefined;
  resolvedMode: string | undefined;
  isReady: boolean;
}

export function useColorTheme(): UseColorThemeReturn {
  const {
    colorTheme,
    setColorTheme,
    availableThemes,
    isLoading: isThemeLoading,
  } = useColorThemeContext();

  const {
    theme: mode,
    setTheme: setMode,
    systemTheme,
    resolvedTheme: resolvedMode,
  } = useTheme();

  const isReady = !isThemeLoading && mode !== undefined;

  return {
    colorTheme,
    setColorTheme,
    availableThemes,
    isThemeLoading,
    mode,
    setMode,
    systemTheme,
    resolvedMode,
    isReady,
  };
}
