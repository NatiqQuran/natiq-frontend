import {
    LAUNCH_SOURCE_STORAGE_KEY,
    resolveLaunchSource,
    type LaunchSource,
} from "@/config/platform"

export function readLaunchSource(): LaunchSource {
    if (typeof window === "undefined") return "web"

    const params = new URLSearchParams(window.location.search)
    if (params.has("source")) return resolveLaunchSource(params.get("source"))

    try {
        return resolveLaunchSource(window.sessionStorage.getItem(LAUNCH_SOURCE_STORAGE_KEY))
    } catch {
        return "web"
    }
}

export function rememberLaunchSource(source: LaunchSource): void {
    try {
        window.sessionStorage.setItem(LAUNCH_SOURCE_STORAGE_KEY, source)
    } catch {
        // Session storage can be unavailable; the in-memory platform state still applies.
    }
}

export function applyThemeColor(color: string): void {
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute("content", color)
}
