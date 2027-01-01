import { useTranslation } from "react-i18next"

import { Footer, Link, Row, Typography } from "@yakad/ui"
import { Button, Chip } from "@yakad/ui/client"

import { appConfig } from "@/config/app"

export function AppFooter() {
    const { t } = useTranslation()

    return (
        <Footer
            paddingInline="large"
            paddingBlock="large"
            contentMaxWidth="76rem"
            wrap
            gap="large"
            style={{ paddingBottom: "calc(var(--natiq-safe-area-bottom) + 12px)" }}
        >
            <Row align="center" justify="between" wrap gap="large">
                <Typography variant="label-large" color="secondary">
                    {t("footer.tagline")}
                </Typography>
                <Row align="center" gap="small" wrap>
                    <Button asChild variant="text">
                        <Link href={appConfig.urls.privacyPolicy} target="_blank" rel="noreferrer">
                            {t("footer.privacyPolicy")}
                        </Link>
                    </Button>
                    <Chip variant="assist" disabled>{t("apps.journal")} · {t("apps.comingSoon")}</Chip>
                    <Chip variant="assist" disabled>{t("apps.sponsor")} · {t("apps.comingSoon")}</Chip>
                    <Chip variant="assist" disabled>{t("apps.developer")} · {t("apps.comingSoon")}</Chip>
                </Row>
            </Row>
        </Footer>
    )
}
