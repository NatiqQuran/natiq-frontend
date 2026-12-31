import { useTranslation } from "react-i18next"

import { Column, Container, Typography } from "@yakad/ui"
import { Button, Card } from "@yakad/ui/client"

import QuranIcon from "@/assets/svg/QuranIcon"
import { VerseTicker } from "@/components/app/VerseTicker"
import { useOpenApp } from "@/hooks/useOpenApp"

export default function QuranView() {
    const { t } = useTranslation()
    const { openApp } = useOpenApp()

    return (
        <Container maxWidth="48rem" paddingInline="large" paddingBlock="page">
            <Column gap="large">
                <Card variant="elevated" padding="extra-large">
                    <Column align="center" gap="large">
                        <Typography as="span" color="primary">
                            <QuranIcon />
                        </Typography>
                        <Column align="center" gap="small">
                            <Typography variant="headline-medium" as="h1" align="center">
                                {t("quran.title")}
                            </Typography>
                            <Typography variant="body-large" color="secondary" align="center">
                                {t("quran.lead")}
                            </Typography>
                        </Column>
                        <VerseTicker />
                        <Column gap="small">
                            <Typography variant="body-medium">{t("quran.point1")}</Typography>
                            <Typography variant="body-medium">{t("quran.point2")}</Typography>
                            <Typography variant="body-medium">{t("quran.point3")}</Typography>
                        </Column>
                        <Button onClick={() => openApp("quran")}>{t("quran.open")}</Button>
                    </Column>
                </Card>
            </Column>
        </Container>
    )
}
