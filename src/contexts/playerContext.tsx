import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react"
import { useLocation, useNavigate } from "react-router-dom"

import {
    isPlayerExpandedState,
    PLAYER_HISTORY_STATE,
    PlayerContext,
    type ShuffleMode,
} from "@/contexts/player"
import { readPlayerPreferences, writePlayerPreferences } from "@/core/preferences/player"

export function PlayerProvider({ children }: { children: ReactNode }) {
    const location = useLocation()
    const navigate = useNavigate()
    const expanded = isPlayerExpandedState(location.state)
    const stored = readPlayerPreferences()
    const [open, setOpen] = useState(true)
    const [playing, setPlaying] = useState(false)
    const [speed, setSpeedState] = useState(stored.speed)
    const [shuffleMode, setShuffleModeState] = useState<ShuffleMode>(stored.shuffleMode)
    const [readingMode, setReadingMode] = useState(false)

    const setSpeed = useCallback((next: number) => {
        setSpeedState(next)
    }, [])

    const setShuffleMode = useCallback((next: ShuffleMode) => {
        setShuffleModeState(next)
    }, [])

    useEffect(() => {
        writePlayerPreferences({ speed, shuffleMode })
    }, [speed, shuffleMode])

    const setExpanded = useCallback(
        (next: boolean) => {
            const openInHistory = isPlayerExpandedState(location.state)
            if (next) {
                if (!openInHistory) {
                    setReadingMode(false)
                    navigate(
                        {
                            pathname: location.pathname,
                            search: location.search,
                            hash: location.hash,
                        },
                        { state: PLAYER_HISTORY_STATE },
                    )
                }
                return
            }

            if (openInHistory) {
                setReadingMode(false)
                navigate(-1)
            }
        },
        [location.hash, location.pathname, location.search, location.state, navigate],
    )

    const value = useMemo(
        () => ({
            open,
            expanded,
            playing,
            speed,
            shuffleMode,
            readingMode: expanded ? readingMode : false,
            setOpen,
            setExpanded,
            setPlaying,
            setSpeed,
            setShuffleMode,
            setReadingMode,
        }),
        [open, expanded, playing, speed, shuffleMode, readingMode, setExpanded, setSpeed, setShuffleMode],
    )

    return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
}
