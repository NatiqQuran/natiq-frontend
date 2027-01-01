import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { Column, Container, Typography } from "@yakad/ui"
import { Button } from "@yakad/ui/client"

export default function HomeView() {
    const { t } = useTranslation()
    const navigate = useNavigate()

    return (
        <Container maxWidth="40rem" paddingInline="large" paddingBlock="page" className="natiq-app-content">
            <Column gap="large" align="start">
                <Column gap="small">
                    <Typography variant="display-large" as="h1">
                        {t("nav.home")}
                    </Typography>
                    <Typography variant="body-large" color="secondary">
                        {t("home.subtitle")}
                    </Typography>
                </Column>
                <Button onClick={() => navigate("/correction")}>{t("home.correction")}</Button>
            </Column>
        </Container>
    )
}
