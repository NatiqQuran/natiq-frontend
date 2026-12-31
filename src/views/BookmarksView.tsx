import { useTranslation } from "react-i18next"

import { Column, Container, Typography } from "@yakad/ui"
import { Card } from "@yakad/ui/client"
import { Material } from "@yakad/symbols"

export default function BookmarksView() {
    const { t } = useTranslation()

    return (
        <Container maxWidth="40rem" paddingInline="large" paddingBlock="page" className="natiq-app-content">
            <Card variant="filled" padding="extra-large">
                <Column align="center" gap="medium">
                    <Material icon="bookmark" />
                    <Typography variant="headline-small" as="h1" align="center">
                        {t("bookmarks.title")}
                    </Typography>
                    <Typography variant="body-large" color="secondary" align="center">
                        {t("bookmarks.empty")}
                    </Typography>
                </Column>
            </Card>
        </Container>
    )
}
