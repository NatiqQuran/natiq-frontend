import { describe, expect, it } from "vitest"

import { DEFAULT_INTRO_LANGUAGE, quranSurahRef } from "@/config/routing"
import { colorForSource, resolveLaunchSource } from "@/config/platform"
import { isPlayerExpandedState } from "@/contexts/player"
import { appPath, introPath, languageFromPath, replaceLanguageInPath } from "@/core/routing/paths"
import { embedAppPath } from "@/lib/openApp"

describe("language routing", () => {
    it("keeps the default intro on the root URL", () => {
        expect(DEFAULT_INTRO_LANGUAGE).toBe("en")
        expect(introPath("en")).toBe("/")
        expect(introPath("fa")).toBe("/fa/")
    })

    it("prefixes application routes", () => {
        expect(appPath("en", "search")).toBe("/en/search")
        expect(appPath("fa", "home")).toBe("/fa/home")
        expect(languageFromPath("/fa/settings")).toBe("fa")
        expect(languageFromPath("/")).toBeNull()
    })

    it("rewrites the current path when the language changes", () => {
        expect(replaceLanguageInPath("/", "fa")).toBe("/fa/")
        expect(replaceLanguageInPath("/fa/", "en")).toBe("/")
        expect(replaceLanguageInPath("/en/search", "fa")).toBe("/fa/search")
    })
})

describe("platform launch", () => {
    it("maps known sources and falls back to web", () => {
        expect(resolveLaunchSource("pwa")).toBe("pwa")
        expect(resolveLaunchSource("telegram")).toBe("telegram")
        expect(resolveLaunchSource(null)).toBe("web")
        expect(colorForSource("web")).toBe("#0E6B5C")
        expect(colorForSource("eitaa")).not.toBe(colorForSource("web"))
    })

    it("builds the configurable Quran player reference", () => {
        expect(quranSurahRef()).toBe("u1:4")
        expect(quranSurahRef({ mushaf: "u", surah: "2", ayah: "255" })).toBe("u2:255")
    })

    it("recognizes the expanded player history state", () => {
        expect(isPlayerExpandedState({ playerExpanded: true })).toBe(true)
        expect(isPlayerExpandedState({ playerExpanded: false })).toBe(false)
        expect(isPlayerExpandedState(null)).toBe(false)
    })

    it("builds an in-app iframe path for embedded pages", () => {
        expect(embedAppPath("https://quran.natiq.org")).toBe("/iframe?src=https%3A%2F%2Fquran.natiq.org")
    })
})
