import type { Settings, ThemeMode } from "@/contexts/settingsContext"

export function nextThemeMode(settings: Settings): ThemeMode {
    if (settings.themeMode === "system") {
        const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches
        return isDark ? "light" : "dark"
    }

    return settings.themeMode === "dark" ? "light" : "dark"
}

export function resolveIsDark(themeMode: ThemeMode): boolean {
    if (themeMode === "dark") return true
    if (themeMode === "light") return false
    return window.matchMedia("(prefers-color-scheme: dark)").matches
}
