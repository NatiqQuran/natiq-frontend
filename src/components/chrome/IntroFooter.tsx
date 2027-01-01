import { useTranslation } from "react-i18next"

import { Footer, Row } from "@yakad/ui"
import { Button } from "@yakad/ui/client"

import { appConfig } from "@/config/app"
import { useOpenApp } from "@/hooks/useOpenApp"

export function IntroFooter() {
    const { t } = useTranslation()
    const { openApp, openUrl } = useOpenApp()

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
                <Button variant="text" onClick={() => openUrl(appConfig.urls.privacyPolicy)}>
                    {t("footer.privacyPolicy")}
                </Button>
                <Row align="center" gap="small" wrap>
                    <Button variant="text" onClick={() => openApp("developer")}>
                        {t("footer.developer")}
                    </Button>
                    <Button variant="text" onClick={() => openApp("sponsor")}>
                        {t("footer.sponsor")}
                    </Button>
                    <Button variant="text" onClick={() => openApp("blog")}>
                        {t("footer.blog")}
                    </Button>
                </Row>
            </Row>
        </Footer>
    )
}
