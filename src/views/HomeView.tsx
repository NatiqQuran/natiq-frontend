import { useTranslation } from "react-i18next"

import { Column, Container, Typography } from "@yakad/ui"

export default function HomeView() {
    const { t } = useTranslation()

    return (
        <Container maxWidth="40rem" paddingInline="large" paddingBlock="page" className="natiq-app-content">
            <Column gap="small">
                <Typography variant="display-large" as="h1">
                    {t("nav.home")}
                </Typography>
                <Typography variant="body-large" color="secondary">
                    {t("home.subtitle")}
                </Typography>
            </Column>
        </Container>
    )
}
