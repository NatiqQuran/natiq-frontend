import { appMeta } from "@/config/app.meta"
import { getEnvVar } from "@/config/env"

export const BASE_DOMAIN = getEnvVar("VITE_BASE_DOMAIN", "natiq.org")

export const appConfig = {
    ...appMeta,
    domain: BASE_DOMAIN,
    logo: {
        mark: "/logoicon.svg",
        icon192: "/logo192.png",
        icon512: "/logo512.png",
        favicon: "/favicon.ico",
    },
    urls: {
        home: `https://${BASE_DOMAIN}`,
        quran: `https://quran.${BASE_DOMAIN}`,
        blog: "https://natiq.org",
        sponsor: "https://sponsor.natiq.org",
        developer: "https://dev.natiq.org",
        privacyPolicy: "https://natiq.org/privacy-policy/",
    },
    features: {
        theme: true,
        i18n: true,
        update: true,
        reset: true,
        installPrompt: true,
        health: true,
    },
} as const

export type AppUrlKey = keyof typeof appConfig.urls
