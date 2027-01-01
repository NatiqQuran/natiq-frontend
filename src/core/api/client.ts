import { getEnvUrlList } from "@/config/env"
import { readCache, writeCache } from "@/core/api/cache"
import { getAuthHeaders } from "@/core/auth/session"

export type RequestOptions = {
    timeoutMs?: number
    cacheTtlMs?: number
    method?: "GET" | "HEAD"
}

export function getApiBases(): string[] {
    return getEnvUrlList("VITE_API_URLS")
}

async function fetchWithTimeout(url: string, options: RequestOptions): Promise<Response> {
    const timeoutMs = options.timeoutMs ?? 5000
    return fetch(url, {
        method: options.method ?? "GET",
        headers: { Accept: "application/json", ...getAuthHeaders() },
        signal: AbortSignal.timeout(timeoutMs),
    })
}

export async function requestJson<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const cacheKey = `${options.method ?? "GET"}:${path}`
    if (options.cacheTtlMs) {
        const cached = readCache<T>(cacheKey)
        if (cached !== undefined) return cached
    }

    const bases = getApiBases()
    if (bases.length === 0) {
        throw new Error("No API hosts are configured.")
    }

    let lastError: unknown
    for (const base of bases) {
        try {
            const response = await fetchWithTimeout(`${base}${path}`, options)
            if (!response.ok) {
                throw new Error(`${response.status} ${base}${path}`)
            }
            const body = (await response.json()) as T
            if (options.cacheTtlMs) writeCache(cacheKey, body, options.cacheTtlMs)
            return body
        } catch (error) {
            lastError = error
        }
    }

    throw lastError instanceof Error ? lastError : new Error("All API hosts failed.")
}

export async function requestFromBase(base: string, path: string, options: RequestOptions = {}): Promise<Response> {
    return fetchWithTimeout(`${base}${path}`, options)
}
