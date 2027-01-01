import { useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react"

import { AuthContext, type EitaaAuthStatus } from "@/contexts/auth"
import { AuthRequestError } from "@/api/auth"
import { getAuthSessionSnapshot, subscribeAuthSession } from "@/core/auth/session"
import { isEitaaMiniApp } from "@/core/eitaa/detect"
import { loginInsideEitaa } from "@/core/eitaa/login"

function subscribe(onStoreChange: () => void): () => void {
    return subscribeAuthSession(onStoreChange)
}

function getSessionSnapshot() {
    return getAuthSessionSnapshot()
}

function messageForError(error: Error): string {
    if (error instanceof AuthRequestError) {
        if (error.code === "invalid") return "invalid"
        if (error.code === "unknown_provider") return "unknown_provider"
        if (error.code === "unavailable") return "unavailable"
        if (error.code === "network") return "network"
    }
    return "network"
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const session = useSyncExternalStore(subscribe, getSessionSnapshot, () => null)
    const [isEitaa] = useState(() => isEitaaMiniApp())
    const [eitaaStatus, setEitaaStatus] = useState<EitaaAuthStatus>(() => (isEitaaMiniApp() ? "pending" : "idle"))
    const [eitaaError, setEitaaError] = useState<string | null>(null)

    useEffect(() => {
        if (!isEitaaMiniApp()) return

        let cancelled = false
        void loginInsideEitaa().then((result) => {
            if (cancelled) return
            if (result.status === "ok") {
                setEitaaStatus("authenticated")
                setEitaaError(null)
                return
            }
            if (result.status === "error") {
                setEitaaStatus("error")
                setEitaaError(messageForError(result.error))
            }
        })

        return () => {
            cancelled = true
        }
    }, [])

    const value = useMemo(
        () => ({
            session,
            eitaaStatus: session && isEitaa ? "authenticated" : eitaaStatus,
            eitaaError,
            isEitaa,
        }),
        [eitaaError, eitaaStatus, isEitaa, session],
    )

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
