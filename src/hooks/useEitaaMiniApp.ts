import { useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { useSnackbar, useTheme } from "@yakad/ui/client"

import { useAuth } from "@/contexts/auth"
import { usePlatform } from "@/contexts/platform"
import { useSettings } from "@/contexts/settingsContext"
import { getEitaaClient } from "@/core/eitaa/detect"
import { applyEitaaChrome, eitaaThemeMode } from "@/core/eitaa/chrome"
import { isEitaaHomePath } from "@/core/eitaa/navigation"
import { DEFAULT_LAUNCH_SEGMENT } from "@/config/routing"
import { resolveLanguage } from "@/core/i18n"
import { appPath } from "@/core/routing/paths"

export function useEitaaMiniApp(): void {
    const location = useLocation()
    const navigate = useNavigate()
    const { t } = useTranslation()
    const { setTheme } = useTheme()
    const { enqueueSnackbar } = useSnackbar()
    const [settings] = useSettings()
    const { setSource } = usePlatform()
    const { eitaaStatus, eitaaError, isEitaa } = useAuth()

    useEffect(() => {
        const webApp = getEitaaClient()
        if (!webApp) return

        setSource("eitaa")
        applyEitaaChrome(webApp)
        webApp.expand()

        const syncTheme = () => {
            applyEitaaChrome(webApp)
            if (settings.themeMode !== "system") return
            const mode = eitaaThemeMode(webApp.colorScheme)
            if (mode) setTheme(mode)
        }

        const onSafeArea = () => applyEitaaChrome(webApp)
        syncTheme()
        webApp.onEvent("themeChanged", syncTheme)
        webApp.onEvent("safeAreaChanged", onSafeArea)
        webApp.onEvent("contentSafeAreaChanged", onSafeArea)

        return () => {
            webApp.offEvent("themeChanged", syncTheme)
            webApp.offEvent("safeAreaChanged", onSafeArea)
            webApp.offEvent("contentSafeAreaChanged", onSafeArea)
        }
    }, [setSource, setTheme, settings.themeMode])

    useEffect(() => {
        const webApp = getEitaaClient()
        if (!webApp) return

        const onBack = () => {
            const historyIndex = window.history.state?.idx
            if (typeof historyIndex === "number" && historyIndex > 0) {
                navigate(-1)
                return
            }
            const language = resolveLanguage(settings.language)
            navigate(appPath(language, DEFAULT_LAUNCH_SEGMENT), { replace: true })
        }

        webApp.BackButton.onClick(onBack)
        if (isEitaaHomePath(location.pathname)) webApp.BackButton.hide()
        else webApp.BackButton.show()

        return () => {
            webApp.BackButton.offClick(onBack)
        }
    }, [location.pathname, navigate, settings.language])

    useEffect(() => {
        const webApp = getEitaaClient()
        if (!webApp) return
        if (eitaaStatus !== "pending") {
            webApp.ready()
            return
        }

        const timer = window.setTimeout(() => webApp.ready(), 4000)
        return () => window.clearTimeout(timer)
    }, [eitaaStatus])

    useEffect(() => {
        if (!isEitaa || eitaaStatus !== "error" || !eitaaError) return
        enqueueSnackbar({
            message: t(`eitaa.errors.${eitaaError}`),
            variant: "standard",
        })
    }, [eitaaError, eitaaStatus, enqueueSnackbar, isEitaa, t])
}
