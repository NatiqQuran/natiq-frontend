export function readLocalJson<T>(key: string, fallback: T): T {
    try {
        const raw = localStorage.getItem(key)
        if (!raw) return fallback
        return JSON.parse(raw) as T
    } catch {
        return fallback
    }
}

export function writeLocalJson(key: string, value: unknown): void {
    localStorage.setItem(key, JSON.stringify(value))
}

export function clearAppStorage(): void {
    localStorage.clear()
    sessionStorage.clear()
}
