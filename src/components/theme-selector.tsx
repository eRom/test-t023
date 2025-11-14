"use client";

import React from "react";
import { Moon, Sun, Monitor, Palette, Check } from "lucide-react";
import { useColorTheme } from "@/hooks/use-color-theme";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function ThemeSelector() {
  const {
    colorTheme,
    setColorTheme,
    availableThemes,
    mode,
    setMode,
    isReady,
  } = useColorTheme();

  const handleThemeChange = async (themeId: string) => {
    try {
      await setColorTheme(themeId);
    } catch (error) {
      console.error("Failed to change theme:", error);
    }
  };

  const getModeIcon = () => {
    switch (mode) {
      case "light":
        return <Sun className="h-4 w-4" />;
      case "dark":
        return <Moon className="h-4 w-4" />;
      default:
        return <Monitor className="h-4 w-4" />;
    }
  };

  if (!isReady) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Thème</CardTitle>
          <CardDescription>Chargement...</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Sélecteur de Thème</CardTitle>
        <CardDescription>
          Personnalisez l'apparence de votre application
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Thème de couleur</label>
            <Badge variant="outline">{colorTheme.name}</Badge>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full justify-between">
                <span className="flex items-center gap-2">
                  <Palette className="h-4 w-4" />
                  {colorTheme.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {colorTheme.description}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              <DropdownMenuLabel>Choisir un thème</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {availableThemes.map((theme) => (
                <DropdownMenuItem
                  key={theme.id}
                  onClick={() => handleThemeChange(theme.id)}
                  className="flex items-center justify-between"
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-medium">{theme.name}</span>
                    {theme.description && (
                      <span className="text-xs text-muted-foreground">
                        {theme.description}
                      </span>
                    )}
                  </div>
                  {colorTheme.id === theme.id && (
                    <Check className="h-4 w-4" />
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Mode d'affichage</label>
            <Badge variant="outline" className="capitalize">
              {mode}
            </Badge>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <Button
              variant={mode === "light" ? "default" : "outline"}
              size="sm"
              onClick={() => setMode("light")}
              className="flex items-center gap-2"
              aria-label="Activer le mode clair"
              aria-pressed={mode === "light"}
            >
              <Sun className="h-4 w-4" />
              <span>Clair</span>
            </Button>

            <Button
              variant={mode === "dark" ? "default" : "outline"}
              size="sm"
              onClick={() => setMode("dark")}
              className="flex items-center gap-2"
              aria-label="Activer le mode sombre"
              aria-pressed={mode === "dark"}
            >
              <Moon className="h-4 w-4" />
              <span>Sombre</span>
            </Button>

            <Button
              variant={mode === "system" ? "default" : "outline"}
              size="sm"
              onClick={() => setMode("system")}
              className="flex items-center gap-2"
              aria-label="Utiliser le mode système"
              aria-pressed={mode === "system"}
            >
              <Monitor className="h-4 w-4" />
              <span>Auto</span>
            </Button>
          </div>
        </div>

        <div className="rounded-lg border p-4 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Thème actif:</span>
            <span className="font-medium">{colorTheme.name}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Mode:</span>
            <span className="font-medium capitalize flex items-center gap-1">
              {getModeIcon()}
              {mode}
            </span>
          </div>
          {colorTheme.fonts.googleFonts.length > 0 && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Fonts:</span>
              <span className="font-medium text-xs">
                {colorTheme.fonts.googleFonts.join(", ")}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function ThemeModeToggle() {
  const { mode, setMode, isReady } = useColorTheme();

  if (!isReady) return null;

  const cycleMode = () => {
    const modes = ["light", "dark", "system"];
    const currentIndex = modes.indexOf(mode || "system");
    const nextMode = modes[(currentIndex + 1) % modes.length];
    setMode(nextMode);
  };

  const getModeIcon = () => {
    switch (mode) {
      case "light":
        return <Sun className="h-5 w-5" />;
      case "dark":
        return <Moon className="h-5 w-5" />;
      default:
        return <Monitor className="h-5 w-5" />;
    }
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={cycleMode}
      title={`Mode actuel: ${mode}`}
      aria-label={`Changer de mode. Mode actuel: ${mode}`}
      aria-pressed={mode !== "system"}
    >
      {getModeIcon()}
      <span className="sr-only">Changer de mode</span>
    </Button>
  );
}

export function ColorThemeDropdown() {
  const {
    colorTheme,
    setColorTheme,
    availableThemes,
    isReady,
  } = useColorTheme();

  if (!isReady) return null;

  const handleThemeChange = async (themeId: string) => {
    try {
      await setColorTheme(themeId);
    } catch (error) {
      console.error("Failed to change theme:", error);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Changer de thème">
          <Palette className="h-5 w-5" />
          <span className="sr-only">Changer de thème</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Thèmes</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {availableThemes.map((theme) => (
          <DropdownMenuItem
            key={theme.id}
            onClick={() => handleThemeChange(theme.id)}
            className="flex items-center justify-between"
          >
            <span>{theme.name}</span>
            {colorTheme.id === theme.id && <Check className="h-4 w-4" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
