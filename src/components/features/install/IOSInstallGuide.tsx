import { useTranslation } from "react-i18next"

import { Typography } from "@yakad/ui"
import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@yakad/ui/client"

import { getEnvBoolean } from "@/config/env"
import { useSettings } from "@/contexts/settingsContext"
import { isEitaaMiniApp } from "@/core/eitaa/detect"
import { isIOS, isPWA, isSafari } from "@/core/pwa/display"

export function IOSInstallGuide() {
    const { t } = useTranslation()
    const [settings, setSettings] = useSettings()
    const seen = settings.pwaInstallPopup.seen

    const shouldShow =
        getEnvBoolean("VITE_ENABLE_PWA_INSTALL_POPUP", true) &&
        !seen &&
        isIOS() &&
        isSafari() &&
        !isPWA() &&
        !isEitaaMiniApp()

    const dismiss = () => {
        setSettings((prev) => ({
            ...prev,
            pwaInstallPopup: { seen: true },
        }))
    }

    return (
        <Dialog
            open={shouldShow}
            onOpenChange={(open) => {
                if (!open) dismiss()
            }}
        >
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t("install.iosTitle")}</DialogTitle>
                    <DialogDescription>{t("install.iosDescription")}</DialogDescription>
                </DialogHeader>
                <Typography variant="body-large">{t("install.iosHint")}</Typography>
                <DialogFooter>
                    <Button onClick={dismiss}>{t("common.gotIt")}</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
