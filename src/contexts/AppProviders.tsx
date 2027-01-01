import { useEffect, type ReactNode } from "react"
import { useTranslation } from "react-i18next"

import { SnackbarProvider, ThemeProvider, useTheme } from "@yakad/ui/client"
import { YakadThemeHead } from "@yakad/ui"

import { AuthProvider } from "@/contexts/authContext"
import { HealthProvider } from "@/contexts/healthContext"
import { usePlatform } from "@/contexts/platform"
import { PlatformProvider } from "@/contexts/platformContext"
import { SettingsProvider, useSettings } from "@/contexts/settingsContext"
import { UpdateProvider } from "@/contexts/updateContext"
import { getEitaaClient, isEitaaMiniApp } from "@/core/eitaa/detect"
import { eitaaThemeMode } from "@/core/eitaa/chrome"
import { applyDocumentLanguage, resolveLanguage } from "@/core/i18n"
import { applyThemeColor } from "@/core/platform/launchSource"
import { InstallPrompt } from "@/components/features/install/InstallPrompt"
import { IOSInstallGuide } from "@/components/features/install/IOSInstallGuide"
import { UpdateBanner } from "@/components/features/update/UpdateBanner"
import { ConnectionStatus } from "@/components/chrome/ConnectionStatus"

function ThemeSync() {
    const [settings] = useSettings()
    const { setTheme } = useTheme()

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
    const { color } = usePlatform()

    useEffect(() => {
        applyThemeColor(color)
    }, [color])

    return (
        <>
            <YakadThemeHead colorScheme="expressive" defaultTheme="system" seedColor={color} />
            <ThemeProvider defaultTheme="system" colorScheme="expressive" seedColor={color}>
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
            </ThemeProvider>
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
