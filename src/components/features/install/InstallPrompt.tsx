import { useTranslation } from "react-i18next"

import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@yakad/ui/client"

import { useSettings } from "@/contexts/settingsContext"
import { getEnvBoolean } from "@/config/env"
import { isEitaaMiniApp } from "@/core/eitaa/detect"
import { isAndroid, isIOS, isPWA } from "@/core/pwa/display"
import { useBeforeInstallPrompt } from "@/hooks/useBeforeInstallPrompt"

export function InstallPrompt() {
    const { t } = useTranslation()
    const { canInstall, triggerInstall } = useBeforeInstallPrompt()
    const [settings, setSettings] = useSettings()
    const seen = settings.pwaInstallPopup.seen

    const showAndroidCard =
        getEnvBoolean("VITE_ENABLE_PWA_INSTALL_POPUP", true) &&
        !seen &&
        canInstall &&
        isAndroid() &&
        !isPWA() &&
        !isIOS() &&
        !isEitaaMiniApp()

    const dismiss = () => {
        setSettings({
            ...settings,
            pwaInstallPopup: { seen: true },
        })
    }

    const onInstall = async () => {
        const result = await triggerInstall()
        if (result.started) dismiss()
    }

    return (
        <Dialog
            open={showAndroidCard}
            onOpenChange={(open) => {
                if (!open) dismiss()
            }}
        >
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t("install.title")}</DialogTitle>
                    <DialogDescription>{t("install.description")}</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button variant="text" onClick={dismiss}>
                        {t("common.later")}
                    </Button>
                    <Button onClick={() => void onInstall()}>{t("common.install")}</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
