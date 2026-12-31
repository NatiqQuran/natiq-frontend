import { useParams } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { Column, Container, Typography } from "@yakad/ui"
import { Card } from "@yakad/ui/client"

import { QURAN_PLAYER_TARGET } from "@/config/routing"

export default function QuranSurahView() {
    const { t } = useTranslation()
    const { surahRef } = useParams()

    return (
        <Container maxWidth="44rem" paddingInline="large" paddingBlock="page">
            <Card variant="elevated" padding="extra-large">
                <Column gap="medium">
                    <Typography variant="headline-medium" as="h1">{t("quran.readingTitle")}</Typography>
                    <Typography variant="body-large" color="secondary">
                        {t("quran.readingLead")}
                    </Typography>
                    <Typography variant="title-medium">
                        {surahRef ?? `${QURAN_PLAYER_TARGET.mushaf}${QURAN_PLAYER_TARGET.surah}:${QURAN_PLAYER_TARGET.ayah}`}
                    </Typography>
                </Column>
            </Card>
        </Container>
    )
}
