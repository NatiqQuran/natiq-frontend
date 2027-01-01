import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { Material } from "@yakad/symbols"
import { Column, Container, Row, Typography } from "@yakad/ui"
import { IconButton } from "@yakad/ui/client"

import { useSettings } from "@/contexts/settings"
import { resolveLanguage } from "@/core/i18n"
import { appPath } from "@/core/routing/paths"

export default function CorrectionView() {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const [settings] = useSettings()

    const goBack = () => {
        const historyIndex = window.history.state?.idx
        if (typeof historyIndex === "number" && historyIndex > 0) {
            navigate(-1)
            return
        }
        navigate(appPath(resolveLanguage(settings.language), "home"), { replace: true })
    }

    return (
        <Container maxWidth="40rem" paddingInline="large" paddingBlock="page" className="natiq-app-content">
            <Column gap="large">
                <Row align="center" gap="small" className="natiq-correction-header">
                    <IconButton aria-label={t("common.back")} variant="text" onClick={goBack}>
                        <Material icon="arrow_back" />
                    </IconButton>
                    <Typography variant="headline-medium" as="h1">
                        {t("correction.title")}
                    </Typography>
                </Row>
            </Column>
        </Container>
    )
}
