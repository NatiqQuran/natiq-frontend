import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"

import { Column, Typography } from "@yakad/ui"

import { fetchRandomAyah, type QuranAyah } from "@/api/quran"

const fallbackVerses = [
    "وَقُل رَّبِّ زِدْنِي عِلْمًا",
    "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    "فَاذْكُرُونِي أَذْكُرْكُمْ",
    "وَاللَّهُ خَيْرُ الرَّازِقِينَ",
    "رَّبِّ اشْرَحْ لِي صَدْرِي",
]

type DisplayVerse = {
    text: string
    caption?: string
}

function captionFor(ayah: QuranAyah) {
    if (!ayah.surahName || !ayah.surahNumber || !ayah.number) return undefined
    return `${ayah.surahName} ${ayah.surahNumber}:${ayah.number}`
}

export function VerseTicker() {
    const { t } = useTranslation()
    const [verse, setVerse] = useState<DisplayVerse>({ text: t("home.verseFallback") })

    useEffect(() => {
        let cancelled = false
        let fallbackIndex = 0
        let request = 0

        async function load() {
            const current = ++request
            const ayah = await fetchRandomAyah()
            if (cancelled || current !== request) return

            if (ayah) {
                setVerse({ text: ayah.text, caption: captionFor(ayah) })
                return
            }

            fallbackIndex = (fallbackIndex + 1) % fallbackVerses.length
            setVerse({ text: fallbackVerses[fallbackIndex] })
        }

        void load()
        const interval = window.setInterval(() => void load(), 15000)

        return () => {
            cancelled = true
            window.clearInterval(interval)
        }
    }, [])

    return (
        <Column align="center" gap="small" className="natiq-verse">
            <Typography variant="title-large" align="center" color="secondary">
                {verse.text}
            </Typography>
            {verse.caption ? (
                <Typography variant="label-large" align="center" color="secondary">
                    {verse.caption}
                </Typography>
            ) : null}
        </Column>
    )
}
