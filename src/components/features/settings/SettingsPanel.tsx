import { useState } from "react"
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
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@yakad/ui/client"

import { LanguagePicker } from "@/components/features/language/LanguagePicker"
import { nextThemeMode, resolveIsDark } from "@/components/features/theme/nextThemeMode"
import { useSettings } from "@/contexts/settingsContext"
import { isEitaaMiniApp } from "@/core/eitaa/detect"
import { isIOS, isPWA } from "@/core/pwa/display"
import { resetApp } from "@/core/pwa/reset"
import { useAppUpdate } from "@/hooks/useAppUpdate"
import { useBeforeInstallPrompt } from "@/hooks/useBeforeInstallPrompt"
import type { ThemeMode } from "@/contexts/settings"

function themeModeLabel(themeMode: ThemeMode, t: (key: string) => string) {
    if (themeMode === "light") return t("common.lightMode")
    if (themeMode === "dark") return t("common.darkMode")
    return t("common.systemTheme")
}

export function SettingsPanel() {
    const { t } = useTranslation()
    const [settings, setSettings] = useSettings()
    const { needRefresh, update } = useAppUpdate()
    const { canInstall, canPrompt, triggerInstall } = useBeforeInstallPrompt()
    const [confirmReset, setConfirmReset] = useState(false)
    const [systemDark, setSystemDark] = useState(() => resolveIsDark("system"))
    const showInstall = !isPWA() && !isEitaaMiniApp()
    const isDark = settings.themeMode === "system" ? systemDark : settings.themeMode === "dark"
    const [installGuideOpen, setInstallGuideOpen] = useState(false)
    const showInstall = !isPWA()
    const ios = isIOS()

    const cycleTheme = () => {
        const themeMode = cycleThemeMode(settings.themeMode)
        setSettings({ ...settings, themeMode })
    }

    const installTitle = ios ? t("install.iosTitle") : t("install.title")
    const installDescription = ios
        ? t("install.iosDescription")
        : canPrompt
            ? t("install.description")
            : canInstall
                ? t("install.androidDescription")
                : t("install.desktopDescription")

    const onInstall = async () => {
        const result = await triggerInstall()
        if (result.started) setInstallGuideOpen(false)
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
                            supporting={themeModeLabel(settings.themeMode, t)}
                            leading={<Material icon="contrast" />}
                            trailing={<Material icon={themeModeIcon(settings.themeMode)} />}
                            interactive
                            onClick={cycleTheme}
                        />
                    </List>
                </div>
            </Column>

            <Column gap="small" className="natiq-settings-section">
                <Typography variant="title-small" color="secondary" className="natiq-settings-heading">
                    {t("settings.language")}
                </Typography>
                <div className="natiq-settings-group natiq-settings-language">
                    <LanguagePicker variant="card" />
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
                                supporting={t("settings.installHint")}
                                leading={<Material icon="download" />}
                                trailing={<Material icon="chevron_right" />}
                                interactive
                                onClick={() => setInstallGuideOpen(true)}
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

            <Dialog open={installGuideOpen} onOpenChange={setInstallGuideOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{installTitle}</DialogTitle>
                        <DialogDescription>{installDescription}</DialogDescription>
                    </DialogHeader>
                    {ios ? <Typography variant="body-large">{t("install.iosHint")}</Typography> : null}
                    {!ios && canInstall && !canPrompt ? (
                        <Typography variant="body-large">{t("install.androidHint")}</Typography>
                    ) : null}
                    {!ios && !canInstall ? (
                        <Typography variant="body-large">{t("install.desktopHint")}</Typography>
                    ) : null}
                    <DialogFooter>
                        <Button variant="text" onClick={() => setInstallGuideOpen(false)}>
                            {canPrompt && !ios ? t("common.later") : t("common.gotIt")}
                        </Button>
                        {canPrompt && !ios ? (
                            <Button onClick={() => void onInstall()}>{t("common.install")}</Button>
                        ) : null}
                    </DialogFooter>
                </DialogContent>
            </Dialog>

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
