const REQUIRED_STRING_VARS = ["VITE_BASE_DOMAIN", "VITE_API_URLS"] as const

function readRaw(key: string): string | undefined {
    const value = import.meta.env[key]
    if (typeof value !== "string") return undefined
    const trimmed = value.trim()
    return trimmed === "" ? undefined : trimmed
}

export function getEnvVar(key: string, fallback = ""): string {
    return readRaw(key) ?? fallback
}

export function getRequiredEnvVar(key: string): string {
    const value = readRaw(key)
    if (!value) {
        throw new Error(`Required environment variable "${key}" is not set.`)
    }
    return value
}

export function getEnvBoolean(key: string, fallback = false): boolean {
    const value = readRaw(key)
    if (value === undefined) return fallback
    return value === "true"
}

export function parseUrlList(raw: string | undefined): string[] {
    if (!raw) return []

    const valid: string[] = []
    for (const item of raw.split(",")) {
        const url = item.trim()
        if (!url) continue
        try {
            const parsed = new URL(url)
            if (parsed.protocol === "https:" || parsed.protocol === "http:") {
                valid.push(url.replace(/\/$/, ""))
            }
        } catch {
            console.error(`[env] Invalid URL skipped: "${url}"`)
        }
    }
    return valid
}

export function getEnvUrlList(key: string): string[] {
    return parseUrlList(readRaw(key))
}

export function validateRequiredEnv(): boolean {
    let ok = true
    for (const key of REQUIRED_STRING_VARS) {
        if (!readRaw(key)) {
            console.error(`[env] Required environment variable "${key}" is not set.`)
            ok = false
        }
    }

    if (getEnvUrlList("VITE_API_URLS").length === 0) {
        console.error("[env] VITE_API_URLS must contain at least one valid URL.")
        ok = false
    }

    return ok
}
