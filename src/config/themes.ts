export interface ThemeConfig {
  id: string;
  name: string;
  description?: string;
  cssFile: string;
  fonts: {
    sans: string;
    serif?: string;
    mono?: string;
    googleFonts: string[];
  };
}

export const themes: ThemeConfig[] = [
  {
    id: "default",
    name: "Default",
    description: "Thème par défaut en noir et blanc",
    cssFile: "/styles/themes/default.css",
    fonts: {
      sans: "system-ui, -apple-system, sans-serif",
      serif: "Georgia, serif",
      mono: "ui-monospace, monospace",
      googleFonts: [],
    },
  },
];

export const defaultTheme = themes[0];

export function getThemeById(id: string): ThemeConfig | undefined {
  return themes.find((theme) => theme.id === id);
}

export function getAllThemes(): ThemeConfig[] {
  return themes;
}
