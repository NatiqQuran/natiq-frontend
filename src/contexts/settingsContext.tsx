import { createCookiesContext } from "@yakad/lib"

import { BASE_DOMAIN } from "@/config/app"
import { resolveCookieDomain } from "@/core/cookies/domain"
import type { AppLanguage } from "@/core/i18n"

export type ThemeMode = "system" | "dark" | "light"

export interface Settings {
    themeMode: ThemeMode
    language: AppLanguage
    pwaInstallPopup: {
        seen: boolean
    }
}

const defaultSettings: Settings = {
    themeMode: "system",
    language: "system",
    pwaInstallPopup: {
        seen: false,
    },
}

export const [SettingsProvider, useSettings] = createCookiesContext<Settings>(
    "settings",
    defaultSettings,
    "/",
    resolveCookieDomain(BASE_DOMAIN),
)
