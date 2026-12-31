import { LAUNCH_SOURCE_STORAGE_KEY } from "@/config/platform"

declare global {
    interface Navigator {
        standalone?: boolean
    }
}

export function isStandaloneDisplayMode(): boolean {
    return window.matchMedia("(display-mode: standalone)").matches
}

export function isIOSStandalone(): boolean {
    return window.navigator.standalone === true
}

export function isAndroidTWAReferrer(): boolean {
    return document.referrer.includes("android-app://")
}

export function isPWA(): boolean {
    if (typeof window === "undefined") return false
    return isStandaloneDisplayMode() || isIOSStandalone() || isAndroidTWAReferrer()
}

export function isEmbeddedFrame(): boolean {
    if (typeof window === "undefined") return false
    try {
        return window.self !== window.top
    } catch {
        return true
    }
}

/** Installed PWAs and in-app frames keep navigation inside the current shell. */
export function opensInAppShell(): boolean {
    if (typeof window === "undefined") return false
    if (isPWA() || isEmbeddedFrame()) return true

    try {
        return window.sessionStorage.getItem(LAUNCH_SOURCE_STORAGE_KEY) === "pwa"
    } catch {
        return false
    }
}

export function isIOS(): boolean {
    return /iphone|ipad|ipod/i.test(navigator.userAgent)
}

export function isAndroid(): boolean {
    return /android/i.test(navigator.userAgent)
}

export function isSafari(): boolean {
    return /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
}
