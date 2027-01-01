import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"

import { Material } from "@yakad/symbols"
import { Column, List, ListItem, Typography } from "@yakad/ui"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    Button,
    IconButton,
    useTheme,
} from "@yakad/ui/client"

import { LanguagePicker } from "@/components/features/language/LanguagePicker"
import { nextThemeMode, resolveIsDark } from "@/components/features/theme/nextThemeMode"
import { useSettings } from "@/contexts/settingsContext"
import { isEitaaMiniApp } from "@/core/eitaa/detect"
import { isIOS, isPWA } from "@/core/pwa/display"
import { resetApp } from "@/core/pwa/reset"
import { useAppUpdate } from "@/hooks/useAppUpdate"
import { useBeforeInstallPrompt } from "@/hooks/useBeforeInstallPrompt"

export function SettingsPanel() {
    const { t } = useTranslation()
    const { setTheme } = useTheme()
    const [settings, setSettings] = useSettings()
    const { needRefresh, update } = useAppUpdate()
    const { canInstall, triggerInstall } = useBeforeInstallPrompt()
    const [confirmReset, setConfirmReset] = useState(false)
    const [systemDark, setSystemDark] = useState(() => resolveIsDark("system"))
    const showInstall = !isPWA() && !isEitaaMiniApp()
    const isDark = settings.themeMode === "system" ? systemDark : settings.themeMode === "dark"

    useEffect(() => {
        const media = window.matchMedia("(prefers-color-scheme: dark)")
        const onChange = () => setSystemDark(media.matches)
        media.addEventListener("change", onChange)
        return () => media.removeEventListener("change", onChange)
    }, [])

    const toggleTheme = () => {
        const themeMode = nextThemeMode(settings)
        setSettings({ ...settings, themeMode })
        setTheme(themeMode)
    }

    return (
        <Column gap="large" className="natiq-settings-panel">
            <Column gap="small" className="natiq-settings-section">
                <Typography variant="title-small" color="secondary" className="natiq-settings-heading">
                    {t("settings.appearance")}
                </Typography>
                <div className="natiq-settings-group">
                    <List>
                        <ListItem
                            headline={t("settings.theme")}
                            leading={<Material icon="contrast" />}
                            trailing={
                                <IconButton
                                    aria-label={isDark ? t("common.lightMode") : t("common.darkMode")}
                                    variant="text"
                                    onClick={toggleTheme}
                                >
                                    <Material icon={isDark ? "dark_mode" : "light_mode"} />
                                </IconButton>
                            }
                        />
                    </List>
                </div>
            </Column>

            <Column gap="small" className="natiq-settings-section">
                <Typography variant="title-small" color="secondary" className="natiq-settings-heading">
                    {t("settings.language")}
                </Typography>
                <div className="natiq-settings-group">
                    <List>
                        <ListItem
                            headline={t("settings.language")}
                            leading={<Material icon="language" />}
                            trailing={<LanguagePicker variant="select" />}
                        />
                    </List>
                </div>
            </Column>

            <Column gap="small" className="natiq-settings-section">
                <Typography variant="title-small" color="secondary" className="natiq-settings-heading">
                    {t("settings.application")}
                </Typography>
                <div className="natiq-settings-group">
                    <List dividers>
                        {needRefresh ? (
                            <ListItem
                                headline={t("common.updateApp")}
                                supporting={t("update.available")}
                                leading={<Material icon="system_update_alt" />}
                                trailing={<Material icon="chevron_right" />}
                                interactive
                                onClick={() => void update()}
                            />
                        ) : (
                            <ListItem
                                headline={t("settings.upToDate")}
                                leading={<Material icon="verified" />}
                            />
                        )}
                        {showInstall ? (
                            <ListItem
                                headline={t("settings.install")}
                                supporting={isIOS() ? t("install.iosDescription") : undefined}
                                leading={<Material icon="download" />}
                                trailing={
                                    canInstall ? (
                                        <Button
                                            variant="text"
                                            onClick={(event) => {
                                                event.stopPropagation()
                                                void triggerInstall()
                                            }}
                                        >
                                            {t("common.install")}
                                        </Button>
                                    ) : (
                                        <Material icon="chevron_right" />
                                    )
                                }
                                interactive={canInstall}
                                onClick={canInstall ? () => void triggerInstall() : undefined}
                            />
                        ) : null}
                        <ListItem
                            headline={t("common.resetApp")}
                            leading={<Material icon="restart_alt" />}
                            trailing={<Material icon="chevron_right" />}
                            interactive
                            onClick={() => setConfirmReset(true)}
                        />
                    </List>
                </div>
            </Column>

            <AlertDialog open={confirmReset} onOpenChange={setConfirmReset}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>{t("settings.resetTitle")}</AlertDialogTitle>
                        <AlertDialogDescription>{t("settings.resetHint")}</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel asChild>
                            <Button variant="text">{t("common.later")}</Button>
                        </AlertDialogCancel>
                        <AlertDialogAction asChild>
                            <Button onClick={() => void resetApp()}>{t("common.resetApp")}</Button>
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </Column>
    )
}
