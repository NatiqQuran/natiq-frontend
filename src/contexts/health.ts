import { createContext } from "react"

import type { ClusterHealth } from "@/core/health/monitor"

export type ConnectionStatus = "connecting" | "online" | "offline" | "disconnected" | "degraded"

export type HealthContextValue = {
    connection: ConnectionStatus
    cluster: ClusterHealth | null
    refresh: () => Promise<void>
}

export const HealthContext = createContext<HealthContextValue | undefined>(undefined)
