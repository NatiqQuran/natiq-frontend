import { useLocation, useNavigate } from "react-router-dom"
import type { MouseEvent } from "react"

import { appPath, stripLanguagePrefix } from "@/core/routing/paths"
import { useRouteLanguage } from "@/hooks/useRouteLanguage"

export function useAppNavigation() {
    const location = useLocation()
    const navigate = useNavigate()
    const language = useRouteLanguage()

    const go = (segment: string) => (event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault()
        navigate(appPath(language, segment), { replace: true })
    }

    const isActive = (segment: string) => {
        const current = stripLanguagePrefix(location.pathname)
        const target = `/${segment}`
        return current === target || current.startsWith(`${target}/`)
    }

    return { location, navigate, language, go, isActive }
}
