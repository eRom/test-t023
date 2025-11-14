import type { ThemeConfig } from "@/config/themes";

const FONT_LINK_PREFIX = "theme-font-";

export function getFontImportUrl(fonts: string[]): string {
  if (fonts.length === 0) return "";
  const fontFamilies = fonts
    .map((font) => font.replace(/\s+/g, "+"))
    .map((font) => `family=${font}:wght@300;400;500;600;700`)
    .join("&");
  return `https://fonts.googleapis.com/css2?${fontFamilies}&display=swap`;
}

export function loadGoogleFonts(theme: ThemeConfig): Promise<void> {
  return new Promise((resolve, reject) => {
    const { googleFonts } = theme.fonts;
    if (googleFonts.length === 0) {
      resolve();
      return;
    }

    const linkId = `${FONT_LINK_PREFIX}${theme.id}`;
    if (document.getElementById(linkId)) {
      resolve();
      return;
    }

    const link = document.createElement("link");
    link.id = linkId;
    link.rel = "stylesheet";
    link.href = getFontImportUrl(googleFonts);
    link.onload = () => resolve();
    link.onerror = () => {
      console.warn(`Failed to load Google Fonts for theme: ${theme.id}`);
      resolve();
    };
    document.head.appendChild(link);
  });
}

export function preloadThemeFonts(theme: ThemeConfig): void {
  const { googleFonts } = theme.fonts;
  if (googleFonts.length === 0) return;

  // Vérifier si les preconnects existent déjà pour éviter les doublons
  const existingPreconnectGoogle = document.querySelector(
    'link[rel="preconnect"][href="https://fonts.googleapis.com"]'
  );
  const existingPreconnectGstatic = document.querySelector(
    'link[rel="preconnect"][href="https://fonts.gstatic.com"]'
  );

  if (!existingPreconnectGoogle) {
    const link = document.createElement("link");
    link.rel = "preconnect";
    link.href = "https://fonts.googleapis.com";
    document.head.appendChild(link);
  }

  if (!existingPreconnectGstatic) {
    const linkCrossOrigin = document.createElement("link");
    linkCrossOrigin.rel = "preconnect";
    linkCrossOrigin.href = "https://fonts.gstatic.com";
    linkCrossOrigin.crossOrigin = "anonymous";
    document.head.appendChild(linkCrossOrigin);
  }
}

export function applyThemeAttribute(themeId: string): void {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-color-theme", themeId);
  }
}

export function getCurrentThemeAttribute(): string | null {
  if (typeof document !== "undefined") {
    return document.documentElement.getAttribute("data-color-theme");
  }
  return null;
}
