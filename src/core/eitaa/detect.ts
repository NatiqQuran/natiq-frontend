import type { EitaaWebApp } from "@/core/eitaa/types"

/**
 * The official SDK always creates `window.Eitaa.WebApp` after the script loads,
 * including in a normal browser. A real Eitaa client reports a platform other
 * than `unknown` and usually provides `initData`.
 */
export function getEitaaWebApp(): EitaaWebApp | null {
    if (typeof window === "undefined") return null
    return window.Eitaa?.WebApp ?? null
}

export function isEitaaMiniApp(webApp: EitaaWebApp | null = getEitaaWebApp()): boolean {
    if (!webApp) return false
    if (typeof webApp.platform === "string" && webApp.platform !== "" && webApp.platform !== "unknown") {
        return true
    }
    return typeof webApp.initData === "string" && webApp.initData.length > 0
}

export function getEitaaClient(): EitaaWebApp | null {
    const webApp = getEitaaWebApp()
    return isEitaaMiniApp(webApp) ? webApp : null
}

/** Raw signed initData for server verification. Never substitute initDataUnsafe. */
export function readEitaaInitData(webApp: EitaaWebApp | null = getEitaaClient()): string {
    if (!webApp || typeof webApp.initData !== "string") return ""
    return webApp.initData
}
