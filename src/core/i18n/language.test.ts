import { describe, expect, it } from "vitest"

import { resolveLanguage } from "@/core/i18n"

describe("resolveLanguage", () => {
    it("returns an explicit locale", () => {
        expect(resolveLanguage("fa")).toBe("fa")
        expect(resolveLanguage("ar")).toBe("ar")
        expect(resolveLanguage("az")).toBe("az")
        expect(resolveLanguage("en")).toBe("en")
    })
})
