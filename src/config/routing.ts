import { SUPPORTED_LANGS } from "@/core/i18n"

/** Intro language used when the URL has no language prefix. Change this constant to move the default intro. */
export const DEFAULT_INTRO_LANGUAGE = "en"

export const ROUTE_LANGUAGES = SUPPORTED_LANGS.map((language) => language.code)

export type RouteLanguage = (typeof SUPPORTED_LANGS)[number]["code"]

export const LAUNCH_PATH = "/launch"

/** Installed PWA opens the launcher search screen. */
export const PWA_LAUNCH_SEGMENT = "search"

/** Default destination after the launch page has processed the entry platform. */
export const DEFAULT_LAUNCH_SEGMENT = "home"

/**
 * Quran player target used by the desktop intro.
 * Values stay configurable until the final mushaf, surah, and ayah are supplied.
 */
export const QURAN_PLAYER_TARGET = {
    mushaf: "u",
    surah: "1",
    ayah: "4",
    surahName: "Al-Fatiha",
} as const

/** Sample labels shown in the player until the live surah and ayah are supplied. */
export const QURAN_PLAYER_SAMPLE = {
    surahName: "Al-Baqarah",
    ayah: "255",
} as const

export function quranSurahRef(
    target: { mushaf: string; surah: string; ayah: string } = QURAN_PLAYER_TARGET,
): string {
    return `${target.mushaf}${target.surah}:${target.ayah}`
}
