import { createColorScheme, createColorVariables, getColorRoles } from "@yakad/ui"

import {
    applyDocumentTheme,
    clearYakadThemeStorage,
    resolveThemeMode,
    type ThemeMode,
} from "@/core/preferences/theme"

let appliedColorVariables: string[] = []

export function applySeedColors(seedColor: string, themeMode: ThemeMode): void {
    if (typeof document === "undefined") return

    const resolved = resolveThemeMode(themeMode)
    const variables = createColorVariables(
        getColorRoles(
            createColorScheme(resolved === "dark", {
                seedColor,
                colorScheme: "expressive",
            }),
        ),
    )
    const root = document.documentElement

    for (const name of appliedColorVariables) {
        if (!(name in variables)) root.style.removeProperty(name)
    }

    for (const [name, value] of Object.entries(variables)) {
        root.style.setProperty(name, value)
    }

    appliedColorVariables = Object.keys(variables)
}

export function applyAppTheme(themeMode: ThemeMode, seedColor: string): void {
    applyDocumentTheme(themeMode)
    applySeedColors(seedColor, themeMode)
    clearYakadThemeStorage()
}
