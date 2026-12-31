import { useTranslation } from "react-i18next"

import { Column, Container, Typography } from "@yakad/ui"

import { SettingsPanel } from "@/components/features/settings/SettingsPanel"

export default function SettingsView() {
    const { t } = useTranslation()

    return (
        <Container maxWidth="40rem" paddingInline="large" paddingBlock="page" className="natiq-app-content">
            <Column gap="large">
                <Typography variant="headline-medium" as="h1">
                    {t("settings.title")}
                </Typography>
                <SettingsPanel />
            </Column>
        </Container>
    )
}
