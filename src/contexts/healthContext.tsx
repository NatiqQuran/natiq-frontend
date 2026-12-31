import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react"

import { HealthContext } from "@/contexts/health"
import { checkClusterHealth, type ClusterHealth } from "@/core/health/monitor"

export function HealthProvider({ children }: { children: ReactNode }) {
    const [connection, setConnection] = useState<"connecting" | "online" | "offline" | "disconnected" | "degraded">("connecting")
    const [cluster, setCluster] = useState<ClusterHealth | null>(null)

    const refresh = useCallback(async () => {
        if (!navigator.onLine) {
            setConnection("offline")
            return
        }

        const next = await checkClusterHealth()
        setCluster(next)
        setConnection(next.status === "online" ? "online" : next.status === "degraded" ? "degraded" : "disconnected")
    }, [])

    useEffect(() => {
        const start = window.setTimeout(() => {
            void refresh()
        }, 0)

        const goOffline = () => setConnection("offline")
        const goOnline = () => {
            void refresh()
        }

        window.addEventListener("offline", goOffline)
        window.addEventListener("online", goOnline)
        const interval = window.setInterval(() => {
            void refresh()
        }, 30000)

        return () => {
            window.clearTimeout(start)
            window.removeEventListener("offline", goOffline)
            window.removeEventListener("online", goOnline)
            window.clearInterval(interval)
        }
    }, [refresh])

    const value = useMemo(() => ({ connection, cluster, refresh }), [cluster, connection, refresh])

    return <HealthContext.Provider value={value}>{children}</HealthContext.Provider>
}
