import { useTranslation } from "react-i18next"

import { Column, Container, Typography } from "@yakad/ui"
import { Button } from "@yakad/ui/client"

import { logoutSession } from "@/api/auth"
import { useAuth } from "@/contexts/auth"
import { getEitaaClient } from "@/core/eitaa/detect"

export default function ProfileView() {
    const { t } = useTranslation()
    const { isEitaa, eitaaStatus, eitaaError, session } = useAuth()

    if (!isEitaa) {
        return <div className="natiq-profile natiq-app-content" />
    }

    const displayName = getEitaaClient()?.initDataUnsafe.user?.first_name

    return (
        <Container maxWidth="40rem" paddingInline="large" paddingBlock="page" className="natiq-app-content">
            <Column gap="large" className="natiq-profile">
                <Typography variant="headline-medium" as="h1">
                    {t("profile.title")}
                </Typography>
                {displayName ? (
                    <Typography variant="title-medium">{t("profile.signedInAs", { name: displayName })}</Typography>
                ) : null}
                {eitaaStatus === "pending" ? (
                    <Typography variant="body-large" color="secondary">
                        {t("profile.eitaaSigningIn")}
                    </Typography>
                ) : null}
                {eitaaStatus === "authenticated" && session ? (
                    <Typography variant="body-large" color="secondary">
                        {t("profile.eitaaSignedIn")}
                    </Typography>
                ) : null}
                {eitaaStatus === "error" ? (
                    <Typography variant="body-large" color="secondary">
                        {t(`eitaa.errors.${eitaaError ?? "network"}`)}
                    </Typography>
                ) : null}
                {session ? (
                    <Button variant="text" onClick={() => void logoutSession()}>
                        {t("profile.signOut")}
                    </Button>
                ) : null}
            </Column>
        </Container>
    )
}
