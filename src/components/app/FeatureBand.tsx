import { useTranslation } from "react-i18next"

import { Column, Grid, GridItem, Typography } from "@yakad/ui"
import { Card } from "@yakad/ui/client"

import QuranIcon from "@/assets/svg/QuranIcon"

export function FeatureBand() {
    const { t } = useTranslation()

    return (
        <Card variant="filled" padding="large">
            <Grid columns={{ compact: 1, medium: 1, expanded: 2, large: 2, extraLarge: 2 }} gap="large">
                <GridItem span={1}>
                    <Column gap="small" justify="center">
                        <Typography variant="headline-small" as="h2">{t("quran.title")}</Typography>
                        <Typography color="secondary">{t("quran.lead")}</Typography>
                    </Column>
                </GridItem>
                <GridItem span={1}>
                    <Column align="center" justify="center">
                        <Typography as="span" color="primary">
                            <QuranIcon />
                        </Typography>
                    </Column>
                </GridItem>
            </Grid>
        </Card>
    )
}
