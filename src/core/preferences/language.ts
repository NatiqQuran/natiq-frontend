import { SUPPORTED_LANGS, type AppLanguage } from "@/core/i18n"

export const LANGUAGE_COOKIE = "natiq.language"

export function isAppLanguage(value: unknown): value is AppLanguage {
    return value === "system" || SUPPORTED_LANGS.some((language) => language.code === value)
}
