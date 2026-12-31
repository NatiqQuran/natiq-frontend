import { describe, expect, it } from "vitest"

import { parseUrlList } from "@/config/env"
import { isAllowedEmbedUrl } from "@/utils/url"
import { resolveCookieDomain } from "@/core/cookies/domain"

describe("parseUrlList", () => {
    it("keeps valid http(s) hosts and strips trailing slashes", () => {
        expect(parseUrlList("https://api.natiq.net/, http://localhost:8080")).toEqual([
            "https://api.natiq.net",
            "http://localhost:8080",
        ])
    })

    it("drops invalid values", () => {
        expect(parseUrlList("not-a-url, ftp://example.com")).toEqual([])
    })
})

describe("resolveCookieDomain", () => {
    it("uses a parent domain on deployed hosts", () => {
        expect(resolveCookieDomain("natiq.org", "quran.natiq.org")).toBe(".natiq.org")
    })

    it("keeps localhost cookies host-only", () => {
        expect(resolveCookieDomain("natiq.org", "localhost")).toBeUndefined()
    })
})

describe("isAllowedEmbedUrl", () => {
    it("allows foundation hosts", () => {
        expect(isAllowedEmbedUrl("https://quran.natiq.org", "natiq.org")).toBe(true)
        expect(isAllowedEmbedUrl("https://natiq.org/privacy-policy/", "natiq.org")).toBe(true)
    })

    it("rejects unrelated hosts", () => {
        expect(isAllowedEmbedUrl("https://example.com", "natiq.org")).toBe(false)
        expect(isAllowedEmbedUrl("javascript:alert(1)", "natiq.org")).toBe(false)
    })
})
