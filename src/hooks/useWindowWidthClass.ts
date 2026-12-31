import { useSyncExternalStore } from "react"

type WindowWidthClass = "compact" | "medium" | "expanded" | "large" | "extraLarge"

function readWidthClass(): WindowWidthClass {
    const width = window.innerWidth
    if (width >= 1600) return "extraLarge"
    if (width >= 1200) return "large"
    if (width >= 840) return "expanded"
    if (width >= 600) return "medium"
    return "compact"
}

function subscribe(onChange: () => void) {
    window.addEventListener("resize", onChange)
    return () => window.removeEventListener("resize", onChange)
}

export function useWindowWidthClass(): WindowWidthClass {
    return useSyncExternalStore(subscribe, readWidthClass, () => "compact")
}
