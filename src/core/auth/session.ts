import { readLocalJson, writeLocalJson } from "@/core/storage/local"

/** Knox login payload shared by password login and messenger login. */
export type AuthSession = {
    token: string
    expiry: string
}

export const AUTH_SESSION_STORAGE_KEY = "natiq-auth"

const listeners = new Set<() => void>()

let cachedRaw: string | null | undefined
let cachedSession: AuthSession | null = null

function emitAuthChange(): void {
    cachedRaw = undefined
    for (const listener of listeners) listener()
}

export function subscribeAuthSession(listener: () => void): () => void {
    listeners.add(listener)
    return () => {
        listeners.delete(listener)
    }
}

export function isAuthSession(value: unknown): value is AuthSession {
    if (!value || typeof value !== "object") return false
    const session = value as { token?: unknown; expiry?: unknown }
    return typeof session.token === "string" && session.token.length > 0 && typeof session.expiry === "string"
}

export function isAuthSessionExpired(session: AuthSession, now = Date.now()): boolean {
    const expiresAt = Date.parse(session.expiry)
    if (Number.isNaN(expiresAt)) return false
    return expiresAt <= now
}

function readRawSession(): string | null {
    if (typeof localStorage === "undefined") return null
    try {
        return localStorage.getItem(AUTH_SESSION_STORAGE_KEY)
    } catch {
        return null
    }
}

export function readAuthSession(): AuthSession | null {
    if (typeof localStorage === "undefined") return null
    const stored = readLocalJson<unknown>(AUTH_SESSION_STORAGE_KEY, null)
    if (!isAuthSession(stored)) return null
    if (isAuthSessionExpired(stored)) {
        clearAuthSession()
        return null
    }
    return stored
}

/** Stable snapshot for useSyncExternalStore. */
export function getAuthSessionSnapshot(): AuthSession | null {
    const raw = readRawSession()
    if (raw === cachedRaw) return cachedSession
    cachedRaw = raw
    cachedSession = readAuthSession()
    return cachedSession
}

export function writeAuthSession(session: AuthSession): void {
    if (typeof localStorage === "undefined") return
    writeLocalJson(AUTH_SESSION_STORAGE_KEY, session)
    emitAuthChange()
}

export function clearAuthSession(): void {
    if (typeof localStorage === "undefined") return
    localStorage.removeItem(AUTH_SESSION_STORAGE_KEY)
    emitAuthChange()
}

export function getAuthToken(): string | null {
    return readAuthSession()?.token ?? null
}

/** Knox expects `Authorization: Token <token>`. */
export function getAuthHeaders(): Record<string, string> {
    const token = getAuthToken()
    return token ? { Authorization: `Token ${token}` } : {}
}

export function resetAuthSessionCacheForTests(): void {
    cachedRaw = undefined
    cachedSession = null
}
