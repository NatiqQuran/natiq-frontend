import { getApiBases, requestFromBase } from "@/core/api/client"

export type ServerStatus = "online" | "degraded" | "offline"

export type ServerHealth = {
    url: string
    status: ServerStatus
    latencyMs: number | null
    detail: string
}

export type ClusterHealth = {
    status: "online" | "degraded" | "disconnected"
    servers: ServerHealth[]
}

const REACHABLE = new Set(["ok", "healthy", "degraded"])

function readStatus(body: unknown): string {
    if (body && typeof body === "object" && "status" in body) {
        return String((body as { status: unknown }).status)
    }
    return ""
}

export async function pingServer(url: string, timeoutMs = 4000): Promise<ServerHealth> {
    const started = performance.now()
    try {
        const response = await requestFromBase(url, "/health/", { timeoutMs })
        const latencyMs = Math.round(performance.now() - started)
        if (!response.ok) {
            return { url, status: "offline", latencyMs, detail: `${response.status}` }
        }
        const body: unknown = await response.json()
        const status = readStatus(body)
        if (!REACHABLE.has(status)) {
            return { url, status: "offline", latencyMs, detail: status || "unhealthy" }
        }
        return {
            url,
            status: status === "degraded" ? "degraded" : "online",
            latencyMs,
            detail: status,
        }
    } catch (error) {
        return {
            url,
            status: "offline",
            latencyMs: null,
            detail: error instanceof Error ? error.message : "unreachable",
        }
    }
}

export async function checkClusterHealth(): Promise<ClusterHealth> {
    const servers = await Promise.all(getApiBases().map((url) => pingServer(url)))
    const online = servers.filter((server) => server.status === "online")
    const degraded = servers.filter((server) => server.status === "degraded")

    if (online.length > 0) {
        return { status: degraded.length > 0 || online.length < servers.length ? "degraded" : "online", servers }
    }
    if (degraded.length > 0) {
        return { status: "degraded", servers }
    }
    return { status: "disconnected", servers }
}
