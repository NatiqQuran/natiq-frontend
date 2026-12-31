import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { Column, Container, Typography } from "@yakad/ui"
import { Button, TextField } from "@yakad/ui/client"

import { quranSurahRef } from "@/config/routing"
import { appPath } from "@/core/routing/paths"
import { useRouteLanguage } from "@/hooks/useRouteLanguage"

export default function SearchView() {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const language = useRouteLanguage()
    const [query, setQuery] = useState("")

    return (
        <Container maxWidth="40rem" paddingInline="large" paddingBlock="page" className="natiq-app-content">
            <Column gap="large">
                <Column gap="small">
                    <Typography variant="headline-medium" as="h1">{t("search.title")}</Typography>
                    <Typography variant="body-large" color="secondary">{t("search.lead")}</Typography>
                </Column>
                <TextField
                    label={t("search.label")}
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                />
                <Button onClick={() => navigate(appPath(language, `quran/surah/${quranSurahRef()}`))}>
                    {t("search.openReading")}
                </Button>
            </Column>
        </Container>
    )
}
