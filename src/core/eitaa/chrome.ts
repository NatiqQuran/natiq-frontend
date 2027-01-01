import type { EitaaColorScheme, EitaaSafeAreaInset, EitaaThemeParams, EitaaWebApp } from "@/core/eitaa/types"

export const EITAA_ROOT_CLASS = "natiq-eitaa"

const SAFE_AREA_VARS = [
    ["--natiq-safe-area-top", "top"],
    ["--natiq-safe-area-bottom", "bottom"],
    ["--natiq-safe-area-left", "left"],
    ["--natiq-safe-area-right", "right"],
] as const

function insetValue(inset: EitaaSafeAreaInset | undefined, edge: keyof EitaaSafeAreaInset): number {
    const value = inset?.[edge]
    return typeof value === "number" && Number.isFinite(value) ? value : 0
}

export function applyEitaaSafeArea(webApp: EitaaWebApp, root: HTMLElement = document.documentElement): void {
    for (const [cssVar, edge] of SAFE_AREA_VARS) {
        const inset = Math.max(
            insetValue(webApp.safeAreaInset, edge),
            insetValue(webApp.contentSafeAreaInset, edge),
        )
        root.style.setProperty(cssVar, `${inset}px`)
    }
}

export function applyEitaaThemeParams(
    themeParams: EitaaThemeParams,
    colorScheme: EitaaColorScheme,
    root: HTMLElement = document.documentElement,
): void {
    root.dataset.eitaaColorScheme = colorScheme
    if (themeParams.bg_color) root.style.setProperty("--natiq-eitaa-bg", themeParams.bg_color)
    if (themeParams.text_color) root.style.setProperty("--natiq-eitaa-text", themeParams.text_color)
    if (themeParams.secondary_bg_color) {
        root.style.setProperty("--natiq-eitaa-secondary-bg", themeParams.secondary_bg_color)
    }
    if (themeParams.header_bg_color) {
        root.style.setProperty("--natiq-eitaa-header-bg", themeParams.header_bg_color)
    }
}

export function applyEitaaChrome(webApp: EitaaWebApp): void {
    const root = document.documentElement
    root.classList.add(EITAA_ROOT_CLASS)
    applyEitaaSafeArea(webApp, root)
    applyEitaaThemeParams(webApp.themeParams ?? {}, webApp.colorScheme === "dark" ? "dark" : "light", root)

    const headerColor = webApp.themeParams?.header_bg_color ?? webApp.themeParams?.bg_color
    const backgroundColor = webApp.themeParams?.bg_color
    try {
        if (headerColor) webApp.setHeaderColor(headerColor)
        if (backgroundColor) webApp.setBackgroundColor(backgroundColor)
    } catch {
        // Older clients may reject color updates; the in-app theme still applies.
    }
}

export function clearEitaaChrome(root: HTMLElement = document.documentElement): void {
    root.classList.remove(EITAA_ROOT_CLASS)
    delete root.dataset.eitaaColorScheme
    for (const [cssVar] of SAFE_AREA_VARS) root.style.removeProperty(cssVar)
    root.style.removeProperty("--natiq-eitaa-bg")
    root.style.removeProperty("--natiq-eitaa-text")
    root.style.removeProperty("--natiq-eitaa-secondary-bg")
    root.style.removeProperty("--natiq-eitaa-header-bg")
}

export function eitaaThemeMode(colorScheme: string | undefined): "light" | "dark" | null {
    if (colorScheme === "dark" || colorScheme === "light") return colorScheme
    return null
}
