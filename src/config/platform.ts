export const LAUNCH_SOURCES = ["web", "telegram", "eitaa", "pwa"] as const

export type LaunchSource = (typeof LAUNCH_SOURCES)[number]

/** Central platform colors. Add a source here when a new entry platform is supported. */
export const colorMap: Record<LaunchSource, string> = {
    web: "#0E6B5C",
    pwa: "#1B4D8C",
    telegram: "#229ED9",
    eitaa: "#EE7B1A",
}

export const LAUNCH_SOURCE_STORAGE_KEY = "natiq-launch-source"

export function isLaunchSource(value: string | null | undefined): value is LaunchSource {
    return LAUNCH_SOURCES.includes(value as LaunchSource)
}

export function resolveLaunchSource(value: string | null | undefined): LaunchSource {
    return isLaunchSource(value) ? value : "web"
}

export function colorForSource(source: LaunchSource): string {
    return colorMap[source]
}
