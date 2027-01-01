import type { Settings, ThemeMode } from "@/contexts/settings"

export function nextThemeMode(settings: Settings): ThemeMode {
    if (settings.themeMode === "system") {
        const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches
        return isDark ? "light" : "dark"
    }

    return settings.themeMode === "dark" ? "light" : "dark"
}

export function cycleThemeMode(themeMode: ThemeMode): ThemeMode {
    if (themeMode === "system") return "light"
    if (themeMode === "light") return "dark"
    return "system"
}

export function themeModeIcon(themeMode: ThemeMode): "brightness_auto" | "light_mode" | "dark_mode" {
    if (themeMode === "light") return "light_mode"
    if (themeMode === "dark") return "dark_mode"
    return "brightness_auto"
}

export function resolveIsDark(themeMode: ThemeMode): boolean {
    if (themeMode === "dark") return true
    if (themeMode === "light") return false
    return window.matchMedia("(prefers-color-scheme: dark)").matches
}
