import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"

import { Material } from "@yakad/symbols"
import { Column, Row } from "@yakad/ui"
import {
    AppBar,
    Button,
    IconButton,
    Popover,
    PopoverContent,
    PopoverTrigger,
    useTheme,
} from "@yakad/ui/client"

import { AppsMenu } from "@/components/chrome/AppsMenu"
import { LanguagePicker } from "@/components/features/language/LanguagePicker"
import { nextThemeMode, resolveIsDark } from "@/components/features/theme/nextThemeMode"
import { useSettings } from "@/contexts/settingsContext"
import { resetApp } from "@/core/pwa/reset"

export function IntroHeader() {
    const { t } = useTranslation()
    const { setTheme } = useTheme()
    const [settings, setSettings] = useSettings()
    const [appsOpen, setAppsOpen] = useState(false)
    const [settingsOpen, setSettingsOpen] = useState(false)
    const isDark = resolveIsDark(settings.themeMode)

    useEffect(() => {
        const closeOnScroll = () => {
            setAppsOpen(false)
            setSettingsOpen(false)
        }

        window.addEventListener("scroll", closeOnScroll)
        return () => window.removeEventListener("scroll", closeOnScroll)
    }, [])

    const toggleTheme = () => {
        const themeMode = nextThemeMode(settings)
        setSettings({ ...settings, themeMode })
        setTheme(themeMode)
    }

    return (
        <AppBar
            variant="small"
            trackScroll
            headline={t("appBar.title")}
            actions={
                <>
                    <Popover open={appsOpen} onOpenChange={setAppsOpen}>
                        <PopoverTrigger asChild>
                            <IconButton aria-label={t("apps.title")}>
                                <Material icon="apps" />
                            </IconButton>
                        </PopoverTrigger>
                        <PopoverContent>
                            <AppsMenu />
                        </PopoverContent>
                    </Popover>
                    <Popover open={settingsOpen} onOpenChange={setSettingsOpen}>
                        <PopoverTrigger asChild>
                            <IconButton aria-label={t("nav.settings")}>
                                <Material icon="settings" />
                            </IconButton>
                        </PopoverTrigger>
                        <PopoverContent>
                            <Column gap="small">
                                <Button variant="text" onClick={() => void resetApp()}>
                                    <Row align="center" gap="small">
                                        <Material icon="restart_alt" />
                                        {t("common.resetApp")}
                                    </Row>
                                </Button>
                                <LanguagePicker variant="menu" />
                                <Button variant="text" onClick={toggleTheme}>
                                    <Row align="center" gap="small">
                                        <Material icon={isDark ? "light_mode" : "dark_mode"} />
                                        {isDark ? t("common.lightMode") : t("common.darkMode")}
                                    </Row>
                                </Button>
                            </Column>
                        </PopoverContent>
                    </Popover>
                </>
            }
        />
    )
}
