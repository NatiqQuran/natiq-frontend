import { createContext } from "react"

export type UpdateContextValue = {
    needRefresh: boolean
    offlineReady: boolean
    update: () => Promise<void>
}

export const UpdateContext = createContext<UpdateContextValue | undefined>(undefined)
