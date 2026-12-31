import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { registerSW } from "virtual:pwa-register"

import { UpdateContext, type UpdateContextValue } from "@/contexts/update"

export function UpdateProvider({ children }: { children: ReactNode }) {
    const [needRefresh, setNeedRefresh] = useState(false)
    const [offlineReady, setOfflineReady] = useState(false)
    const updateSW = useRef<((reload?: boolean) => Promise<void>) | null>(null)

    useEffect(() => {
        updateSW.current = registerSW({
            immediate: true,
            onNeedRefresh() {
                setNeedRefresh(true)
            },
            onOfflineReady() {
                setOfflineReady(true)
            },
        })
    }, [])

    const value = useMemo<UpdateContextValue>(
        () => ({
            needRefresh,
            offlineReady,
            update: async () => {
                if (updateSW.current) await updateSW.current(true)
            },
        }),
        [needRefresh, offlineReady],
    )

    return <UpdateContext.Provider value={value}>{children}</UpdateContext.Provider>
}
