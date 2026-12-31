import { useTranslation } from "react-i18next"

import { Material } from "@yakad/symbols"
import { Column, Row, Typography } from "@yakad/ui"
import { Card, IconButton } from "@yakad/ui/client"

import { QURAN_PLAYER_SAMPLE } from "@/config/routing"
import { usePlayer } from "@/contexts/player"
import type { MouseEvent } from "react"

export function MusicPlayer() {
    const { t } = useTranslation()
    const { playing, setPlaying, setOpen, setExpanded } = usePlayer()

    const stop = (event: MouseEvent<HTMLElement>) => {
        event.stopPropagation()
    }

    return (
        <Card
            variant="filled"
            padding="medium"
            className="natiq-search-player"
            onClick={() => setExpanded(true)}
        >
            <Row align="center" justify="between" gap="small">
                <IconButton
                    aria-label={playing ? t("intro.pause") : t("intro.play")}
                    onClick={(event) => {
                        stop(event)
                        setPlaying(!playing)
                    }}
                >
                    <Material icon={playing ? "pause" : "play_arrow"} />
                </IconButton>
                <Column align="center" gap="micro">
                    <Typography variant="title-medium" align="center">
                        {QURAN_PLAYER_SAMPLE.surahName}
                    </Typography>
                    <Typography variant="label-large" color="secondary" align="center">
                        {t("intro.ayah", { number: QURAN_PLAYER_SAMPLE.ayah })}
                    </Typography>
                </Column>
                <IconButton
                    aria-label={t("intro.closePlayer")}
                    onClick={(event) => {
                        stop(event)
                        setOpen(false)
                        setExpanded(false)
                    }}
                >
                    <Material icon="close" />
                </IconButton>
            </Row>
        </Card>
    )
}
