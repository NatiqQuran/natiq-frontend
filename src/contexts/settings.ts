import { createContext, useContext, type Dispatch, type SetStateAction } from "react"

import type { Settings } from "@/core/preferences/settings"

export type { Settings }
export type { ThemeMode } from "@/core/preferences/theme"

export type SettingsContextValue = [Settings, Dispatch<SetStateAction<Settings>>]

export const SettingsContext = createContext<SettingsContextValue | null>(null)

export function useSettings(): SettingsContextValue {
    const context = useContext(SettingsContext)
    if (!context) {
        throw new Error("useSettings must be used within SettingsProvider")
    }
    return context
}
