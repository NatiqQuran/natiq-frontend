import { createContext, useContext } from "react"

import type { LaunchSource } from "@/config/platform"

export type PlatformContextValue = {
    source: LaunchSource
    color: string
    setSource: (source: LaunchSource) => void
}

export const PlatformContext = createContext<PlatformContextValue | null>(null)

export function usePlatform(): PlatformContextValue {
    const value = useContext(PlatformContext)
    if (!value) throw new Error("usePlatform must be used within PlatformProvider")
    return value
}
