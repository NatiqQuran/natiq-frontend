import { getApiBases } from "@/core/api/client"
import {
    clearAuthSession,
    getAuthHeaders,
    isAuthSession,
    writeAuthSession,
    type AuthSession,
} from "@/core/auth/session"

export type AuthErrorCode = "invalid" | "unknown_provider" | "unavailable" | "network" | "credentials"

export class AuthRequestError extends Error {
    readonly code: AuthErrorCode
    readonly status: number | null

    constructor(code: AuthErrorCode, message: string, status: number | null = null) {
        super(message)
        this.name = "AuthRequestError"
        this.code = code
        this.status = status
    }
}

type JsonBody = Record<string, unknown>

async function postAuth(path: string, body: JsonBody, auth = false): Promise<{ status: number; payload: unknown }> {
    const bases = getApiBases()
    if (bases.length === 0) {
        throw new AuthRequestError("network", "No API hosts are configured.")
    }

    let lastError: unknown
    for (const base of bases) {
        try {
            const response = await fetch(`${base}${path}`, {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                    ...(auth ? getAuthHeaders() : {}),
                },
                body: JSON.stringify(body),
                signal: AbortSignal.timeout(8000),
            })
            const payload = await readPayload(response)
            return { status: response.status, payload }
        } catch (error) {
            lastError = error
        }
    }

    throw lastError instanceof AuthRequestError
        ? lastError
        : new AuthRequestError("network", "Could not reach the authentication server.")
}

async function readPayload(response: Response): Promise<unknown> {
    const text = await response.text()
    if (!text) return null
    try {
        return JSON.parse(text) as unknown
    } catch {
        return { detail: text }
    }
}

function readDetail(payload: unknown): string {
    if (payload && typeof payload === "object" && "detail" in payload) {
        const detail = (payload as { detail: unknown }).detail
        if (typeof detail === "string" && detail.trim()) return detail
    }
    return ""
}

function storeSession(payload: unknown): AuthSession {
    if (!isAuthSession(payload)) {
        throw new AuthRequestError("invalid", "The server returned an unexpected login response.")
    }
    writeAuthSession(payload)
    return payload
}

/** Same Knox session path as messenger login. */
export async function loginWithPassword(username: string, password: string): Promise<AuthSession> {
    const { status, payload } = await postAuth("/auth/login/", { username, password })
    if (status === 200) return storeSession(payload)
    if (status === 400 || status === 401) {
        throw new AuthRequestError("credentials", readDetail(payload) || "Unable to log in with those credentials.", status)
    }
    throw new AuthRequestError("network", readDetail(payload) || "Login failed.", status)
}

/**
 * Exchange the raw Eitaa `initData` string for a Knox token.
 * The string is sent unchanged; the server verifies the hash.
 */
export async function loginWithEitaaInitData(initData: string): Promise<AuthSession> {
    if (!initData) {
        throw new AuthRequestError("invalid", "Eitaa did not provide signed login data.")
    }

    const { status, payload } = await postAuth("/auth/messengers/eitaa/", { init_data: initData })
    if (status === 200) return storeSession(payload)
    if (status === 400) {
        throw new AuthRequestError(
            "invalid",
            readDetail(payload) || "Invalid messenger authentication data.",
            status,
        )
    }
    if (status === 404) {
        throw new AuthRequestError("unknown_provider", readDetail(payload) || "Unknown messenger provider.", status)
    }
    if (status === 503) {
        throw new AuthRequestError(
            "unavailable",
            readDetail(payload) || "Messenger authentication is not configured.",
            status,
        )
    }
    throw new AuthRequestError("network", readDetail(payload) || "Eitaa login failed.", status)
}

export async function logoutSession(): Promise<void> {
    try {
        await postAuth("/auth/logout/", {}, true)
    } catch {
        // Local session is cleared even if the server is unreachable.
    } finally {
        clearAuthSession()
    }
}
