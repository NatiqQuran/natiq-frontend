import { appConfig } from "@/config/app"
import { getEitaaClient } from "@/core/eitaa/detect"

const PAYMENT_PATH_PATTERN = /(?:^|\/)(?:pay|payment|payments|donate|donation|donations|invoice|checkout)(?:\/|$)/i

export function isPaymentOrDonationUrl(url: string): boolean {
    try {
        const parsed = new URL(url)
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return false
        if (parsed.href === appConfig.urls.sponsor || parsed.hostname === "sponsor.natiq.org") return true
        if (parsed.hostname.startsWith("sponsor.")) return true
        return PAYMENT_PATH_PATTERN.test(parsed.pathname)
    } catch {
        return false
    }
}

/**
 * Payment and donation pages must leave the Eitaa WebView / iframe.
 * Returns true when the URL was handed to Eitaa.
 */
export function openPaymentOrDonationLink(url: string): boolean {
    const webApp = getEitaaClient()
    if (!webApp || !isPaymentOrDonationUrl(url)) return false
    webApp.openLink(url)
    return true
}
