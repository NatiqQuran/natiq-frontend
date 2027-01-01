import { stripLanguagePrefix } from "@/core/routing/paths"

const HOME_PATHS = new Set(["/", "/home", "/launch"])

/** Home screens hide Eitaa's BackButton so the mini app can close. */
export function isEitaaHomePath(pathname: string): boolean {
    const path = stripLanguagePrefix(pathname).replace(/\/+$/, "") || "/"
    return HOME_PATHS.has(path)
}
