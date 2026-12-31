import { useTranslation } from "react-i18next"

import { Material } from "@yakad/symbols"
import { Column, Grid, GridItem, Row, Typography } from "@yakad/ui"
import { Card } from "@yakad/ui/client"

import { useOpenApp } from "@/hooks/useOpenApp"

const PLACEHOLDERS = [
    { key: "journal", icon: "newspaper" as const, descriptionKey: "apps.journalDescription" },
    { key: "sponsor", icon: "favorite" as const, descriptionKey: "apps.sponsorDescription" },
    { key: "developer", icon: "construction" as const, descriptionKey: "apps.developerDescription" },
]

export function AppsMenu() {
    const { t } = useTranslation()
    const { openApp } = useOpenApp()

    return (
        <Column gap="medium">
            <Card variant="elevated" interactive padding="large" onClick={() => openApp("quran")}>
                <Row align="center" justify="between" gap="medium">
                    <Column gap="micro">
                        <Typography variant="title-medium">{t("apps.quran")}</Typography>
                        <Typography variant="body-small" color="secondary">
                            {t("apps.quranDescription")}
                        </Typography>
                    </Column>
                    <Material icon="menu_book" size="large" />
                </Row>
            </Card>

            <Grid columns={2} gap="small">
                {PLACEHOLDERS.map((app) => (
                    <GridItem key={app.key} span={1}>
                        <Card variant="outlined" padding="medium">
                            <Column gap="small">
                                <Material icon={app.icon} />
                                <Typography variant="label-large">{t(`apps.${app.key}`)}</Typography>
                                <Typography variant="body-small" color="secondary">
                                    {t(app.descriptionKey)}
                                </Typography>
                            </Column>
                        </Card>
                    </GridItem>
                ))}
            </Grid>
        </Column>
    )
}
