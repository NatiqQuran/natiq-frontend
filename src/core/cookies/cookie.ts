import { BASE_DOMAIN } from "@/config/app"
import { resolveCookieDomain } from "@/core/cookies/domain"

const COOKIE_MAX_AGE_SECONDS = 365 * 24 * 60 * 60

export function readCookie(name: string): string | undefined {
    if (typeof document === "undefined") return undefined

    const prefix = `${name}=`
    const match = document.cookie
        .split(";")
        .map((part) => part.trim())
        .find((part) => part.startsWith(prefix))

    if (!match) return undefined

    try {
        return decodeURIComponent(match.slice(prefix.length))
    } catch {
        return undefined
    }
}

export function writeCookie(name: string, value: string): void {
    if (typeof document === "undefined") return

    const domain = resolveCookieDomain(BASE_DOMAIN)
    const secure = typeof location !== "undefined" && location.protocol === "https:"
    let cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax`

    if (domain) cookie += `; domain=${domain}`
    if (secure) cookie += "; Secure"

    document.cookie = cookie
}

export function deleteCookie(name: string): void {
    if (typeof document === "undefined") return

    const domain = resolveCookieDomain(BASE_DOMAIN)
    let cookie = `${name}=; path=/; max-age=0; SameSite=Lax`
    if (domain) cookie += `; domain=${domain}`
    document.cookie = cookie
}
