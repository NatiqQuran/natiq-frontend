import { deleteCookie, readCookie, writeCookie } from "@/core/cookies/cookie"
import { isAppLanguage, LANGUAGE_COOKIE } from "@/core/preferences/language"
import { isThemeMode, THEME_COOKIE, type ThemeMode } from "@/core/preferences/theme"
import { readLocalJson, writeLocalJson } from "@/core/storage/local"
import type { AppLanguage } from "@/core/i18n"

export const INSTALL_POPUP_STORAGE_KEY = "natiq.pwaInstallPopup"
export const LEGACY_SETTINGS_COOKIE = "settings"

export type Settings = {
    themeMode: ThemeMode
    language: AppLanguage
    pwaInstallPopup: {
        seen: boolean
    }
}

export const defaultSettings: Settings = {
    themeMode: "system",
    language: "system",
    pwaInstallPopup: {
        seen: false,
    },
}

const listeners = new Set<() => void>()
let snapshot: Settings = defaultSettings
let hydrated = false

function readInstallPopupSeen(): boolean {
    const stored = readLocalJson<{ seen?: unknown }>(INSTALL_POPUP_STORAGE_KEY, { seen: false })
    return stored.seen === true
}

function readLegacySettings(): Partial<Settings> | undefined {
    const raw = readCookie(LEGACY_SETTINGS_COOKIE)
    if (!raw) return undefined

    try {
        const parsed = JSON.parse(raw) as Partial<Settings>
        return parsed && typeof parsed === "object" ? parsed : undefined
    } catch {
        return undefined
    }
}

function readSettings(): Settings {
    const legacy = readLegacySettings()
    const themeCookie = readCookie(THEME_COOKIE)
    const languageCookie = readCookie(LANGUAGE_COOKIE)

    return {
        themeMode: isThemeMode(themeCookie)
            ? themeCookie
            : isThemeMode(legacy?.themeMode)
              ? legacy.themeMode
              : defaultSettings.themeMode,
        language: isAppLanguage(languageCookie)
            ? languageCookie
            : isAppLanguage(legacy?.language)
              ? legacy.language
              : defaultSettings.language,
        pwaInstallPopup: {
            seen: readInstallPopupSeen() || legacy?.pwaInstallPopup?.seen === true,
        },
    }
}

function persistSettings(settings: Settings): void {
    writeCookie(THEME_COOKIE, settings.themeMode)
    writeCookie(LANGUAGE_COOKIE, settings.language)
    writeLocalJson(INSTALL_POPUP_STORAGE_KEY, settings.pwaInstallPopup)
    deleteCookie(LEGACY_SETTINGS_COOKIE)
}

function emit(): void {
    snapshot = readSettings()
    listeners.forEach((listener) => listener())
}

export function hydrateSettings(): Settings {
    if (!hydrated) {
        snapshot = readSettings()
        persistSettings(snapshot)
        hydrated = true
    }
    return snapshot
}

export function getSettingsSnapshot(): Settings {
    return snapshot
}

export function subscribeSettings(listener: () => void): () => void {
    listeners.add(listener)
    return () => {
        listeners.delete(listener)
    }
}

export function writeSettings(next: Settings): void {
    persistSettings(next)
    snapshot = next
    hydrated = true
    listeners.forEach((listener) => listener())
}

export function refreshSettings(): void {
    emit()
}

export function clearPreferenceStorage(): void {
    deleteCookie(THEME_COOKIE)
    deleteCookie(LANGUAGE_COOKIE)
    deleteCookie(LEGACY_SETTINGS_COOKIE)
    try {
        localStorage.removeItem(INSTALL_POPUP_STORAGE_KEY)
    } catch {
        // Reset still continues when storage is unavailable.
    }
    snapshot = defaultSettings
    hydrated = true
    listeners.forEach((listener) => listener())
}
