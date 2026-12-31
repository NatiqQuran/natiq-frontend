import {
    DEFAULT_INTRO_LANGUAGE,
    ROUTE_LANGUAGES,
    type RouteLanguage,
} from "@/config/routing"

export function isRouteLanguage(value: string | undefined): value is RouteLanguage {
    return ROUTE_LANGUAGES.includes(value as RouteLanguage)
}

export function languageFromPath(pathname: string): RouteLanguage | null {
    const segment = pathname.split("/").filter(Boolean)[0]
    return isRouteLanguage(segment) ? segment : null
}

export function introPath(language: string): string {
    return language === DEFAULT_INTRO_LANGUAGE ? "/" : `/${language}/`
}

export function appPath(language: string, segment: string): string {
    const clean = segment.replace(/^\/+/, "")
    return clean ? `/${language}/${clean}` : introPath(language)
}

export function replaceLanguageInPath(pathname: string, language: string): string {
    const parts = pathname.split("/").filter(Boolean)
    if (parts.length === 0 || (parts.length === 1 && isRouteLanguage(parts[0]))) {
        return introPath(language)
    }

    if (isRouteLanguage(parts[0])) {
        parts[0] = language
        return `/${parts.join("/")}`
    }

    return appPath(language, parts.join("/"))
}

export function stripLanguagePrefix(pathname: string): string {
    const parts = pathname.split("/").filter(Boolean)
    if (isRouteLanguage(parts[0])) parts.shift()
    return `/${parts.join("/")}`
}
