import { useCallback, useMemo, useSyncExternalStore, type Dispatch, type ReactNode, type SetStateAction } from "react"

import { SettingsContext, type SettingsContextValue } from "@/contexts/settings"
import {
    defaultSettings,
    getSettingsSnapshot,
    subscribeSettings,
    writeSettings,
    type Settings,
} from "@/core/preferences/settings"

export function SettingsProvider({ children }: { children: ReactNode }) {
    const settings = useSyncExternalStore(subscribeSettings, getSettingsSnapshot, () => defaultSettings)

    const setSettings = useCallback<Dispatch<SetStateAction<Settings>>>((action) => {
        const current = getSettingsSnapshot()
        const next = typeof action === "function" ? action(current) : action
        writeSettings(next)
    }, [])

    const value = useMemo<SettingsContextValue>(() => [settings, setSettings], [settings, setSettings])

    return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}
