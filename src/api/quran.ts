import { requestJson } from "@/core/api/client"

export type QuranAyah = {
    text: string
    number: number
    surahNumber: number
    surahName: string
}

function readAyah(value: unknown): QuranAyah | null {
    if (!value || typeof value !== "object") return null

    const ayah = value as {
        text?: unknown
        number?: unknown
        surah_number?: unknown
        surah?: { names?: { name?: unknown }[] }
    }

    if (typeof ayah.text !== "string" || ayah.text.trim() === "") return null

    const surahName = ayah.surah?.names?.find((name) => typeof name.name === "string")?.name

    return {
        text: ayah.text.trim(),
        number: typeof ayah.number === "number" ? ayah.number : 0,
        surahNumber: typeof ayah.surah_number === "number" ? ayah.surah_number : 0,
        surahName: typeof surahName === "string" ? surahName : "",
    }
}

export async function fetchRandomAyah(): Promise<QuranAyah | null> {
    try {
        const body = await requestJson<unknown>("/ayahs/random/?rasm_ol_mushaf=u", {
            cacheTtlMs: 10_000,
        })
        const item = Array.isArray(body) ? body[0] : body
        return readAyah(item)
    } catch {
        return null
    }
}
