type CacheEntry<T> = {
    value: T
    expiresAt: number
}

const store = new Map<string, CacheEntry<unknown>>()

export function readCache<T>(key: string): T | undefined {
    const entry = store.get(key)
    if (!entry) return undefined
    if (Date.now() > entry.expiresAt) {
        store.delete(key)
        return undefined
    }
    return entry.value as T
}

export function writeCache<T>(key: string, value: T, ttlMs: number): void {
    store.set(key, { value, expiresAt: Date.now() + ttlMs })
}

export function clearCache(): void {
    store.clear()
}
