import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { loginWithEitaaInitData, loginWithPassword } from "@/api/auth"
import {
    AUTH_SESSION_STORAGE_KEY,
    getAuthHeaders,
    readAuthSession,
    resetAuthSessionCacheForTests,
    writeAuthSession,
} from "@/core/auth/session"
import { applyEitaaChrome, eitaaThemeMode } from "@/core/eitaa/chrome"
import { getEitaaClient, isEitaaMiniApp, readEitaaInitData } from "@/core/eitaa/detect"
import { isPaymentOrDonationUrl, openPaymentOrDonationLink } from "@/core/eitaa/links"
import { loginInsideEitaa, resetEitaaLoginForTests } from "@/core/eitaa/login"
import { isEitaaHomePath } from "@/core/eitaa/navigation"
import type { EitaaWebApp } from "@/core/eitaa/types"

function memoryStorage(): Storage {
    const store = new Map<string, string>()
    return {
        get length() {
            return store.size
        },
        clear() {
            store.clear()
        },
        getItem(key: string) {
            return store.get(key) ?? null
        },
        key(index: number) {
            return [...store.keys()][index] ?? null
        },
        removeItem(key: string) {
            store.delete(key)
        },
        setItem(key: string, value: string) {
            store.set(key, value)
        },
    }
}

function createWebApp(overrides: Partial<EitaaWebApp> = {}): EitaaWebApp {
    return {
        initData: "",
        initDataUnsafe: {},
        version: "1.0",
        platform: "unknown",
        colorScheme: "light",
        themeParams: {},
        isExpanded: false,
        safeAreaInset: { top: 12, bottom: 8, left: 0, right: 0 },
        contentSafeAreaInset: { top: 20, bottom: 0, left: 0, right: 0 },
        BackButton: {
            isVisible: false,
            show: vi.fn(),
            hide: vi.fn(),
            onClick: vi.fn(),
            offClick: vi.fn(),
        },
        ready: vi.fn(),
        expand: vi.fn(),
        close: vi.fn(),
        openLink: vi.fn(),
        setHeaderColor: vi.fn(),
        setBackgroundColor: vi.fn(),
        onEvent: vi.fn(),
        offEvent: vi.fn(),
        ...overrides,
    }
}

describe("Eitaa detection", () => {
    afterEach(() => {
        vi.unstubAllGlobals()
    })

    it("treats a missing SDK as outside Eitaa", () => {
        vi.stubGlobal("window", {})
        expect(isEitaaMiniApp()).toBe(false)
        expect(getEitaaClient()).toBeNull()
    })

    it("ignores the SDK stub that a normal browser receives", () => {
        const webApp = createWebApp({ platform: "unknown", initData: "" })
        vi.stubGlobal("window", { Eitaa: { WebApp: webApp } })
        expect(isEitaaMiniApp()).toBe(false)
        expect(getEitaaClient()).toBeNull()
    })

    it("detects a real Eitaa client from platform or initData", () => {
        const android = createWebApp({ platform: "android", initData: "auth_date=1&hash=abc" })
        vi.stubGlobal("window", { Eitaa: { WebApp: android } })
        expect(isEitaaMiniApp()).toBe(true)
        expect(readEitaaInitData()).toBe("auth_date=1&hash=abc")

        const hashed = createWebApp({ platform: "unknown", initData: "user=%7B%7D&hash=def" })
        expect(isEitaaMiniApp(hashed)).toBe(true)
    })
})

describe("Eitaa navigation and links", () => {
    afterEach(() => {
        vi.unstubAllGlobals()
    })

    it("hides the BackButton on home routes", () => {
        expect(isEitaaHomePath("/")).toBe(true)
        expect(isEitaaHomePath("/en/home")).toBe(true)
        expect(isEitaaHomePath("/fa/")).toBe(true)
        expect(isEitaaHomePath("/launch")).toBe(true)
        expect(isEitaaHomePath("/en/search")).toBe(false)
        expect(isEitaaHomePath("/en/quran/surah/u1:4")).toBe(false)
    })

    it("opens donation links through Eitaa openLink", () => {
        const webApp = createWebApp({ platform: "web", initData: "hash=1" })
        vi.stubGlobal("window", { Eitaa: { WebApp: webApp } })

        expect(isPaymentOrDonationUrl("https://sponsor.natiq.org")).toBe(true)
        expect(isPaymentOrDonationUrl("https://quran.natiq.org")).toBe(false)
        expect(openPaymentOrDonationLink("https://sponsor.natiq.org")).toBe(true)
        expect(webApp.openLink).toHaveBeenCalledWith("https://sponsor.natiq.org")
        expect(openPaymentOrDonationLink("https://quran.natiq.org")).toBe(false)
    })
})

describe("Eitaa chrome", () => {
    it("maps color scheme and applies the larger safe-area inset", () => {
        expect(eitaaThemeMode("dark")).toBe("dark")
        expect(eitaaThemeMode("light")).toBe("light")
        expect(eitaaThemeMode("unknown")).toBeNull()

        const style = new Map<string, string>()
        const root = {
            classList: { add: vi.fn(), remove: vi.fn() },
            dataset: {} as DOMStringMap,
            style: {
                setProperty: (name: string, value: string) => {
                    style.set(name, value)
                },
                removeProperty: (name: string) => {
                    style.delete(name)
                },
            },
        } as unknown as HTMLElement

        const webApp = createWebApp({
            platform: "android",
            colorScheme: "dark",
            themeParams: { bg_color: "#111111", header_bg_color: "#222222" },
        })

        vi.stubGlobal("document", { documentElement: root })
        applyEitaaChrome(webApp)
        expect(style.get("--natiq-safe-area-top")).toBe("20px")
        expect(style.get("--natiq-eitaa-bg")).toBe("#111111")
        expect(webApp.setHeaderColor).toHaveBeenCalledWith("#222222")
        vi.unstubAllGlobals()
    })
})

describe("auth session and Eitaa login", () => {
    beforeEach(() => {
        vi.stubGlobal("localStorage", memoryStorage())
        resetAuthSessionCacheForTests()
        resetEitaaLoginForTests()
        vi.stubEnv("VITE_API_URLS", "https://api.natiq.net")
    })

    afterEach(() => {
        vi.unstubAllGlobals()
        vi.unstubAllEnvs()
        vi.restoreAllMocks()
        resetEitaaLoginForTests()
        resetAuthSessionCacheForTests()
    })

    it("stores the Knox token the same way for password and Eitaa login", async () => {
        const fetchMock = vi.fn()
            .mockResolvedValueOnce(
                new Response(JSON.stringify({ token: "knox-pass", expiry: "2099-01-01T00:00:00Z" }), { status: 200 }),
            )
            .mockResolvedValueOnce(
                new Response(JSON.stringify({ token: "knox-eitaa", expiry: "2099-01-01T00:00:00Z" }), { status: 200 }),
            )
        vi.stubGlobal("fetch", fetchMock)

        await loginWithPassword("natiq", "secret")
        expect(readAuthSession()).toEqual({ token: "knox-pass", expiry: "2099-01-01T00:00:00Z" })
        expect(getAuthHeaders()).toEqual({ Authorization: "Token knox-pass" })

        const initData = "auth_date=1709144340&user=%7B%22id%22%3A1%7D&hash=abc"
        await loginWithEitaaInitData(initData)
        expect(fetchMock).toHaveBeenLastCalledWith(
            "https://api.natiq.net/auth/messengers/eitaa/",
            expect.objectContaining({
                method: "POST",
                body: JSON.stringify({ init_data: initData }),
            }),
        )
        expect(readAuthSession()?.token).toBe("knox-eitaa")
        expect(localStorage.getItem(AUTH_SESSION_STORAGE_KEY)).toContain("knox-eitaa")
    })

    it("maps messenger login failures to user-facing codes", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue(
                new Response(JSON.stringify({ detail: "Invalid messenger authentication data." }), { status: 400 }),
            ),
        )
        await expect(loginWithEitaaInitData("bad")).rejects.toMatchObject({ code: "invalid", status: 400 })

        vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 404 })))
        await expect(loginWithEitaaInitData("x")).rejects.toMatchObject({ code: "unknown_provider", status: 404 })

        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue(
                new Response(JSON.stringify({ detail: "Messenger authentication is not configured." }), { status: 503 }),
            ),
        )
        await expect(loginWithEitaaInitData("x")).rejects.toMatchObject({ code: "unavailable", status: 503 })
    })

    it("logs in with the raw initData only inside Eitaa", async () => {
        const webApp = createWebApp({
            platform: "tdesktop",
            initData: "auth_date=1&hash=raw",
            initDataUnsafe: { user: { id: 1, first_name: "Display" } },
        })
        vi.stubGlobal("window", { Eitaa: { WebApp: webApp } })
        const fetchMock = vi.fn().mockResolvedValue(
            new Response(JSON.stringify({ token: "from-eitaa", expiry: "2099-01-01T00:00:00Z" }), { status: 200 }),
        )
        vi.stubGlobal("fetch", fetchMock)

        await expect(loginInsideEitaa()).resolves.toMatchObject({ status: "ok" })
        expect(fetchMock.mock.calls[0]?.[1]).toEqual(
            expect.objectContaining({
                body: JSON.stringify({ init_data: "auth_date=1&hash=raw" }),
            }),
        )

        vi.stubGlobal("window", { Eitaa: { WebApp: createWebApp() } })
        resetEitaaLoginForTests()
        await expect(loginInsideEitaa()).resolves.toEqual({ status: "skipped" })
    })

    it("does not treat initDataUnsafe as credentials", async () => {
        writeAuthSession({ token: "keep", expiry: "2099-01-01T00:00:00Z" })
        const webApp = createWebApp({
            platform: "android",
            initData: "",
            initDataUnsafe: { user: { id: 99, first_name: "Unsafe" }, hash: "nope" },
        })
        vi.stubGlobal("window", { Eitaa: { WebApp: webApp } })
        const fetchMock = vi.fn()
        vi.stubGlobal("fetch", fetchMock)

        await expect(loginInsideEitaa()).resolves.toMatchObject({ status: "error" })
        expect(fetchMock).not.toHaveBeenCalled()
    })
})
