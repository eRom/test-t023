"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { defaultTheme, getThemeById, getAllThemes } from "@/config/themes";
import type { ThemeConfig } from "@/config/themes";
import {
  applyThemeAttribute,
  preloadThemeFonts,
  loadGoogleFonts,
} from "@/lib/theme-utils";

const COLOR_THEME_STORAGE_KEY = "color-theme";

interface ColorThemeContextType {
  colorTheme: ThemeConfig;
  setColorTheme: (themeId: string) => Promise<void>;
  availableThemes: ThemeConfig[];
  isLoading: boolean;
}

const ColorThemeContext = createContext<ColorThemeContextType | undefined>(
  undefined
);

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: string;
  storageKey?: string;
  enableSystem?: boolean;
}

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  const [colorTheme, setColorThemeState] = useState<ThemeConfig>(defaultTheme);
  const [isLoading, setIsLoading] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || isInitialized) return;

    const initializeTheme = () => {
      try {
        const savedThemeId = localStorage.getItem(COLOR_THEME_STORAGE_KEY);
        const themeToLoad = savedThemeId
          ? getThemeById(savedThemeId) || defaultTheme
          : defaultTheme;

        // Les CSS sont déjà dans globals.css, on applique juste l'attribut
        applyThemeAttribute(themeToLoad.id);

        // Charger les Google Fonts si nécessaire
        if (themeToLoad.fonts.googleFonts.length > 0) {
          preloadThemeFonts(themeToLoad);
          loadGoogleFonts(themeToLoad);
        }

        setColorThemeState(themeToLoad);
        setIsInitialized(true);
      } catch (error) {
        console.error("Failed to initialize theme:", error);
        setColorThemeState(defaultTheme);
        setIsInitialized(true);
      } finally {
        setIsLoading(false);
      }
    };

    initializeTheme();
  }, [isInitialized]);

  const setColorTheme = async (themeId: string): Promise<void> => {
    const newTheme = getThemeById(themeId);

    if (!newTheme) {
      console.error(`Theme not found: ${themeId}`);
      return;
    }

    if (newTheme.id === colorTheme.id) {
      return;
    }

    setIsLoading(true);

    try {
      // Les CSS sont déjà dans globals.css, on change juste l'attribut
      applyThemeAttribute(newTheme.id);

      // Charger les Google Fonts si nécessaire
      if (newTheme.fonts.googleFonts.length > 0) {
        await loadGoogleFonts(newTheme);
      }

      setColorThemeState(newTheme);
      localStorage.setItem(COLOR_THEME_STORAGE_KEY, newTheme.id);
    } catch (error) {
      console.error("Failed to change theme:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const contextValue: ColorThemeContextType = {
    colorTheme,
    setColorTheme,
    availableThemes: getAllThemes(),
    isLoading,
  };

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange={false}
      storageKey="app-theme-mode"
      {...props}
    >
      <ColorThemeContext.Provider value={contextValue}>
        {children}
      </ColorThemeContext.Provider>
    </NextThemesProvider>
  );
}

export function useColorThemeContext() {
  const context = useContext(ColorThemeContext);
  if (context === undefined) {
    throw new Error(
      "useColorThemeContext must be used within a ThemeProvider"
    );
  }
  return context;
}
