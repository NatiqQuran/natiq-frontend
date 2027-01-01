import { clearCache } from "@/core/api/cache"
import { clearPlayerPreferences } from "@/core/preferences/player"
import { clearPreferenceStorage } from "@/core/preferences/settings"
import { clearYakadThemeStorage } from "@/core/preferences/theme"
import { clearAppStorage } from "@/core/storage/local"

export async function resetApp(): Promise<void> {
    clearCache()
    clearPreferenceStorage()
    clearPlayerPreferences()
    clearYakadThemeStorage()
    clearAppStorage()

    if ("caches" in window) {
        const keys = await caches.keys()
        await Promise.all(keys.map((key) => caches.delete(key)))
    }

    if ("serviceWorker" in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations()
        await Promise.all(registrations.map((registration) => registration.unregister()))
    }

    window.location.reload()
}
