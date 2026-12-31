import { useMemo, useState, type ReactNode } from "react"

import { colorForSource, type LaunchSource } from "@/config/platform"
import { applyThemeColor, readLaunchSource, rememberLaunchSource } from "@/core/platform/launchSource"
import { PlatformContext } from "@/contexts/platform"

export function PlatformProvider({ children }: { children: ReactNode }) {
    const [source, setSourceState] = useState<LaunchSource>(() => readLaunchSource())

    const value = useMemo(() => ({
        source,
        color: colorForSource(source),
        setSource: (next: LaunchSource) => {
            rememberLaunchSource(next)
            applyThemeColor(colorForSource(next))
            setSourceState(next)
        },
    }), [source])

    return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>
}
