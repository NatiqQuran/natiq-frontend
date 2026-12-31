import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { Center, Column, Typography } from "@yakad/ui"
import { Button } from "@yakad/ui/client"

export default function NotFoundView() {
    const { t } = useTranslation()
    const navigate = useNavigate()

    return (
        <Center minHeight="60dvh">
            <Column align="center" gap="medium">
                <Typography variant="headline-medium" as="h1">{t("errors.title")}</Typography>
                <Button onClick={() => navigate("/")}>{t("nav.home")}</Button>
            </Column>
        </Center>
    )
}
