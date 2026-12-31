import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { Column, Grid, GridItem, Row, Typography } from "@yakad/ui"
import { Button, Card } from "@yakad/ui/client"

import LogoMark from "@/assets/svg/LogoMark"
import { VerseTicker } from "@/components/app/VerseTicker"
import { appPath } from "@/core/routing/paths"
import { useRouteLanguage } from "@/hooks/useRouteLanguage"
import { useOpenApp } from "@/hooks/useOpenApp"

export function HomeHero() {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const language = useRouteLanguage()
    const { openApp } = useOpenApp()

    return (
        <Card variant="elevated" padding="extra-large" className="natiq-hero">
            <Grid columns={{ compact: 1, medium: 1, expanded: 2, large: 2, extraLarge: 2 }} gap="extra-extra-large">
                <GridItem span={1}>
                    <Column align="center" justify="center" className="natiq-hero-mark">
                        <LogoMark size={196} />
                    </Column>
                </GridItem>
                <GridItem span={1}>
                    <Column align="center" justify="center" gap="large">
                        <Column align="center" gap="small">
                            <Typography variant="label-large" color="primary" align="center">
                                {t("home.kicker")}
                            </Typography>
                            <Row align="center" justify="center" wrap gap="small">
                                <Typography variant="display-small" as="h1" align="center">
                                    {t("home.titleLead")}
                                </Typography>
                                <Typography variant="display-small" as="span" align="center" color="primary">
                                    {t("home.titleAccent")}
                                </Typography>
                            </Row>
                            <Typography variant="title-medium" color="secondary" align="center">
                                {t("home.subtitle")}
                            </Typography>
                        </Column>
                        <VerseTicker />
                        <Row align="center" justify="center" wrap gap="small">
                            <Button onClick={() => openApp("quran")}>{t("home.openQuran")}</Button>
                            <Button variant="tonal" onClick={() => navigate(appPath(language, "apps"))}>
                                {t("home.exploreApps")}
                            </Button>
                        </Row>
                    </Column>
                </GridItem>
            </Grid>
        </Card>
    )
}
