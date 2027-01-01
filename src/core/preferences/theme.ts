export const THEME_COOKIE = "natiq.theme"
export const YAKAD_THEME_STORAGE_KEY = "yakad-theme"

export type ThemeMode = "system" | "dark" | "light"

export function isThemeMode(value: unknown): value is ThemeMode {
    return value === "system" || value === "dark" || value === "light"
}

export function resolveThemeMode(themeMode: ThemeMode): "light" | "dark" {
    if (themeMode === "dark" || themeMode === "light") return themeMode
    try {
        return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
    } catch {
        return "light"
    }
}

export function applyDocumentTheme(themeMode: ThemeMode): void {
    if (typeof document === "undefined") return

    const resolved = resolveThemeMode(themeMode)
    const root = document.documentElement
    root.setAttribute("data-yakad-theme", resolved)
    root.classList.toggle("dark", resolved === "dark")
    root.style.colorScheme = resolved
}

export function clearYakadThemeStorage(): void {
    try {
        localStorage.removeItem(YAKAD_THEME_STORAGE_KEY)
    } catch {
        // Theme switching still works when storage is unavailable.
    }
}
