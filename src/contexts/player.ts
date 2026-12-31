import { createContext, useContext } from "react"

export type ShuffleMode = "off" | "shuffle" | "repeat"

export const PLAYER_HISTORY_STATE = { playerExpanded: true } as const

export type PlayerHistoryState = {
    playerExpanded?: boolean
}

export function isPlayerExpandedState(state: unknown): boolean {
    return typeof state === "object" && state !== null && (state as PlayerHistoryState).playerExpanded === true
}

export type PlayerContextValue = {
    open: boolean
    expanded: boolean
    playing: boolean
    speed: number
    shuffleMode: ShuffleMode
    readingMode: boolean
    setOpen: (open: boolean) => void
    setExpanded: (expanded: boolean) => void
    setPlaying: (playing: boolean) => void
    setSpeed: (speed: number) => void
    setShuffleMode: (mode: ShuffleMode) => void
    setReadingMode: (readingMode: boolean) => void
}

export const PlayerContext = createContext<PlayerContextValue | null>(null)

export function usePlayer(): PlayerContextValue {
    const context = useContext(PlayerContext)
    if (!context) {
        throw new Error("usePlayer must be used within PlayerProvider")
    }
    return context
}
