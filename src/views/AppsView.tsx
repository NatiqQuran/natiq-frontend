import { useTranslation } from "react-i18next"

import { Column, Container, Typography } from "@yakad/ui"

import { AppsMenu } from "@/components/chrome/AppsMenu"

export default function AppsView() {
    const { t } = useTranslation()

    return (
        <Container maxWidth="48rem" paddingInline="large" paddingBlock="page">
            <Column gap="large">
                <Column gap="small">
                    <Typography variant="headline-medium" as="h1">{t("apps.title")}</Typography>
                    <Typography variant="body-large" color="secondary">
                        {t("apps.subtitle")}
                    </Typography>
                </Column>
                <AppsMenu />
            </Column>
        </Container>
    )
}
