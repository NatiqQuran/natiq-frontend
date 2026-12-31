import i18n from "i18next"
import { initReactI18next } from "react-i18next"

import ar from "@/core/i18n/locales/ar"
import az from "@/core/i18n/locales/az"
import en from "@/core/i18n/locales/en"
import fa from "@/core/i18n/locales/fa"

export const RTL_LANGS = ["fa", "ar"] as const

export const SUPPORTED_LANGS = [
    { code: "en", label: "English" },
    { code: "ar", label: "العربية" },
    { code: "fa", label: "فارسی" },
    { code: "az", label: "Azərbaycan" },
] as const

export type AppLanguage = (typeof SUPPORTED_LANGS)[number]["code"] | "system"

i18n.use(initReactI18next).init({
    resources: {
        en: { translation: en },
        fa: { translation: fa },
        ar: { translation: ar },
        az: { translation: az },
    },
    fallbackLng: "en",
    interpolation: {
        escapeValue: false,
    },
})

export function resolveLanguage(language: AppLanguage): string {
    if (language !== "system") return language
    const detected = navigator.language.slice(0, 2)
    return SUPPORTED_LANGS.some((item) => item.code === detected) ? detected : "en"
}

export function applyDocumentLanguage(language: string): void {
    document.documentElement.lang = language
    document.documentElement.dir = RTL_LANGS.includes(language as (typeof RTL_LANGS)[number]) ? "rtl" : "ltr"
}

export default i18n
