import type { ShuffleMode } from "@/contexts/player"
import { readLocalJson, writeLocalJson } from "@/core/storage/local"

export const PLAYER_STORAGE_KEY = "natiq.player"

export const PLAYER_SPEEDS = [0.75, 1, 1.25, 1.5, 2] as const

export type PlayerPreferences = {
    speed: number
    shuffleMode: ShuffleMode
}

export const defaultPlayerPreferences: PlayerPreferences = {
    speed: 1,
    shuffleMode: "off",
}

function isShuffleMode(value: unknown): value is ShuffleMode {
    return value === "off" || value === "shuffle" || value === "repeat"
}

function isPlayerSpeed(value: unknown): value is number {
    return typeof value === "number" && PLAYER_SPEEDS.includes(value as (typeof PLAYER_SPEEDS)[number])
}

export function readPlayerPreferences(): PlayerPreferences {
    const stored = readLocalJson<Partial<PlayerPreferences>>(PLAYER_STORAGE_KEY, defaultPlayerPreferences)
    return {
        speed: isPlayerSpeed(stored.speed) ? stored.speed : defaultPlayerPreferences.speed,
        shuffleMode: isShuffleMode(stored.shuffleMode) ? stored.shuffleMode : defaultPlayerPreferences.shuffleMode,
    }
}

export function writePlayerPreferences(preferences: PlayerPreferences): void {
    writeLocalJson(PLAYER_STORAGE_KEY, preferences)
}

export function clearPlayerPreferences(): void {
    try {
        localStorage.removeItem(PLAYER_STORAGE_KEY)
    } catch {
        // Reset still continues when storage is unavailable.
    }
}
