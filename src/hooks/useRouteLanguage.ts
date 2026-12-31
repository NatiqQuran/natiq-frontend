import { useLocation } from "react-router-dom"

import { DEFAULT_INTRO_LANGUAGE } from "@/config/routing"
import { languageFromPath } from "@/core/routing/paths"
import { resolveLanguage } from "@/core/i18n"
import { useSettings } from "@/contexts/settingsContext"

export function useRouteLanguage(): string {
    const location = useLocation()
    const [settings] = useSettings()
    return languageFromPath(location.pathname) ?? (
        location.pathname === "/" ? DEFAULT_INTRO_LANGUAGE : resolveLanguage(settings.language)
    )
}
