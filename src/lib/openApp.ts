import type { NavigateFunction } from "react-router-dom"

import { appConfig, type AppUrlKey } from "@/config/app"
import { openPaymentOrDonationLink } from "@/core/eitaa/links"
import { opensInAppShell } from "@/core/pwa/display"

export function embedAppPath(url: string): string {
    return `/iframe?src=${encodeURIComponent(url)}`
}

export function openAppUrl(url: string, navigate: NavigateFunction): void {
    if (!url) return

    if (openPaymentOrDonationLink(url)) return

    if (opensInAppShell()) {
        navigate(embedAppPath(url))
        return
    }

    window.open(url, "_blank", "noopener,noreferrer")
}

export function openApp(app: AppUrlKey, navigate: NavigateFunction): void {
    const url = appConfig.urls[app]
    if (!url) return
    openAppUrl(url, navigate)
}
