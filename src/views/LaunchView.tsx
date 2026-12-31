import { useEffect } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { Center, Column, Typography } from "@yakad/ui"
import { LoadingIndicator } from "@yakad/ui"

import { DEFAULT_LAUNCH_SEGMENT, PWA_LAUNCH_SEGMENT } from "@/config/routing"
import { resolveLaunchSource } from "@/config/platform"
import { rememberLaunchSource } from "@/core/platform/launchSource"
import { appPath } from "@/core/routing/paths"
import { resolveLanguage } from "@/core/i18n"
import { useSettings } from "@/contexts/settingsContext"
import { usePlatform } from "@/contexts/platform"

export default function LaunchView() {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const [params] = useSearchParams()
    const [settings] = useSettings()
    const { setSource } = usePlatform()
    const source = resolveLaunchSource(params.get("source"))

    useEffect(() => {
        rememberLaunchSource(source)
        setSource(source)

        const language = resolveLanguage(settings.language)
        const segment = source === "pwa" ? PWA_LAUNCH_SEGMENT : DEFAULT_LAUNCH_SEGMENT
        const destination = appPath(language, segment)
        const frame = window.requestAnimationFrame(() => {
            navigate(destination, { replace: true })
        })

        return () => window.cancelAnimationFrame(frame)
    }, [navigate, setSource, settings.language, source])

    return (
        <Center minHeight="100dvh">
            <Column align="center" gap="medium">
                <Typography variant="headline-small" as="h1" align="center">
                    {t("launch.title")}
                </Typography>
                <Typography variant="body-large" color="secondary" align="center">
                    {t(`launch.${source}`)}
                </Typography>
                <LoadingIndicator />
            </Column>
        </Center>
    )
}
