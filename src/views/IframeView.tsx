import { useNavigate, useSearchParams } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { Material } from "@yakad/symbols"
import { Center, Typography } from "@yakad/ui"
import { IconButton } from "@yakad/ui/client"

import { BASE_DOMAIN } from "@/config/app"
import { DEFAULT_LAUNCH_SEGMENT, PWA_LAUNCH_SEGMENT } from "@/config/routing"
import { useSettings } from "@/contexts/settingsContext"
import { resolveLanguage } from "@/core/i18n"
import { readLaunchSource } from "@/core/platform/launchSource"
import { appPath } from "@/core/routing/paths"
import { isAllowedEmbedUrl } from "@/utils/url"

function fallbackAppPath(language: string) {
    const source = readLaunchSource()
    const segment = source === "pwa" ? PWA_LAUNCH_SEGMENT : DEFAULT_LAUNCH_SEGMENT
    return appPath(language, segment)
}

export default function IframeView() {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const [settings] = useSettings()
    const [params] = useSearchParams()
    const src = params.get("src") ?? ""
    const language = resolveLanguage(settings.language)

    const goBack = () => {
        const historyIndex = window.history.state?.idx
        if (typeof historyIndex === "number" && historyIndex > 0) {
            navigate(-1)
            return
        }
        navigate(fallbackAppPath(language), { replace: true })
    }

    if (!isAllowedEmbedUrl(src, BASE_DOMAIN)) {
        return (
            <Center minHeight="100dvh">
                <div className="natiq-embed-back">
                    <IconButton aria-label={t("common.back")} onClick={goBack}>
                        <Material icon="arrow_back" />
                    </IconButton>
                </div>
                <Typography variant="body-large">{t("errors.embed")}</Typography>
            </Center>
        )
    }

    return (
        <div className="natiq-embed-shell">
            <div className="natiq-embed-back">
                <IconButton aria-label={t("common.back")} onClick={goBack}>
                    <Material icon="arrow_back" />
                </IconButton>
            </div>
            <iframe title={t("appBar.title")} src={src} className="natiq-embed" />
        </div>
    )
}
