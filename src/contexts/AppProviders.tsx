import { useEffect, type ReactNode } from "react"
import { useTranslation } from "react-i18next"

import { YakadThemeHead } from "@yakad/ui"

import { AuthProvider } from "@/contexts/authContext"
import { HealthProvider } from "@/contexts/healthContext"
import { usePlatform } from "@/contexts/platform"
import { PlatformProvider } from "@/contexts/platformContext"
import { useSettings } from "@/contexts/settings"
import { SettingsProvider } from "@/contexts/settingsContext"
import { SnackbarProvider } from "@/contexts/snackbarContext"
import { UpdateProvider } from "@/contexts/updateContext"
import { getEitaaClient, isEitaaMiniApp } from "@/core/eitaa/detect"
import { eitaaThemeMode } from "@/core/eitaa/chrome"
import { applyDocumentLanguage, resolveLanguage } from "@/core/i18n"
import { applyThemeColor } from "@/core/platform/launchSource"
import { applyAppTheme } from "@/core/theme/applyTheme"
import { InstallPrompt } from "@/components/features/install/InstallPrompt"
import { IOSInstallGuide } from "@/components/features/install/IOSInstallGuide"
import { UpdateBanner } from "@/components/features/update/UpdateBanner"
import { ConnectionStatus } from "@/components/chrome/ConnectionStatus"

function ThemeSync() {
    const [settings] = useSettings()
    const { color } = usePlatform()

    useEffect(() => {
        if (settings.themeMode === "system" && isEitaaMiniApp()) {
            const mode = eitaaThemeMode(getEitaaClient()?.colorScheme)
            if (mode) {
                setTheme(mode)
                return
            }
        }
        setTheme(settings.themeMode)
    }, [setTheme, settings.themeMode])
        applyAppTheme(settings.themeMode, color)
        applyThemeColor(color)

        if (settings.themeMode !== "system") return

        const media = window.matchMedia("(prefers-color-scheme: dark)")
        const onChange = () => applyAppTheme("system", color)
        media.addEventListener("change", onChange)
        return () => media.removeEventListener("change", onChange)
    }, [color, settings.themeMode])

    return null
}

function LanguageSync() {
    const [settings] = useSettings()
    const { i18n } = useTranslation()

    useEffect(() => {
        const language = resolveLanguage(settings.language)
        void i18n.changeLanguage(language)
        applyDocumentLanguage(language)
    }, [i18n, settings.language])

    return null
}

function ThemedApp({ children }: { children: ReactNode }) {
    return (
        <>
            <YakadThemeHead themeScript={false} />
            <SnackbarProvider>
                <UpdateProvider>
                    <HealthProvider>
                        <ThemeSync />
                        <LanguageSync />
                        <ConnectionStatus />
                        {children}
                        <IOSInstallGuide />
                        <InstallPrompt />
                        <UpdateBanner />
                    </HealthProvider>
                </UpdateProvider>
            </SnackbarProvider>
        </>
    )
}

export function AppProviders({ children }: { children: ReactNode }) {
    return (
        <SettingsProvider>
            <PlatformProvider>
                <AuthProvider>
                    <ThemedApp>{children}</ThemedApp>
                </AuthProvider>
            </PlatformProvider>
        </SettingsProvider>
    )
}
