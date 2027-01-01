import { createContext, useContext } from "react"

import type { AuthSession } from "@/core/auth/session"

export type EitaaAuthStatus = "idle" | "pending" | "authenticated" | "error"

export type AuthContextValue = {
    session: AuthSession | null
    eitaaStatus: EitaaAuthStatus
    eitaaError: string | null
    isEitaa: boolean
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth(): AuthContextValue {
    const value = useContext(AuthContext)
    if (!value) throw new Error("useAuth must be used within AuthProvider")
    return value
}
