import { describe, expect, it } from "vitest"

import { isAppLanguage } from "@/core/preferences/language"
import { isThemeMode } from "@/core/preferences/theme"

describe("preference guards", () => {
    it("accepts supported theme modes", () => {
        expect(isThemeMode("system")).toBe(true)
        expect(isThemeMode("light")).toBe(true)
        expect(isThemeMode("dark")).toBe(true)
        expect(isThemeMode("sepia")).toBe(false)
    })

    it("accepts supported languages", () => {
        expect(isAppLanguage("system")).toBe(true)
        expect(isAppLanguage("fa")).toBe(true)
        expect(isAppLanguage("de")).toBe(false)
    })
})
