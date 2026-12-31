import { useTranslation } from "react-i18next"

import { Row } from "@yakad/ui"
import { AppBar } from "@yakad/ui/client"

import LogoMark from "@/assets/svg/LogoMark"

export function AppHeader() {
    const { t } = useTranslation()

    return (
        <AppBar
            variant="small"
            trackScroll
            headline={
                <Row align="center" gap="small">
                    <LogoMark size={28} title={t("appBar.title")} />
                    {t("appBar.title")}
                </Row>
            }
        />
    )
}
