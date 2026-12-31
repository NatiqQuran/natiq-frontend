import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { Column, Container, Grid, GridItem, Image, PageShell, Row, Typography } from "@yakad/ui"
import { Button, Card } from "@yakad/ui/client"

import LogoMark from "@/assets/svg/LogoMark"
import QuranIcon from "@/assets/svg/QuranIcon"
import { VerseTicker } from "@/components/app/VerseTicker"
import { IntroFooter } from "@/components/chrome/IntroFooter"
import { IntroHeader } from "@/components/chrome/IntroHeader"

type IntroViewProps = {
    language: string
}

export default function IntroView({ language }: IntroViewProps) {
    const { t } = useTranslation()
    const navigate = useNavigate()

    const introductions = [
        {
            title: t("apps.quranTitle"),
            text1: t("apps.quranText1"),
            text2: t("apps.quranText2"),
            art: <QuranIcon />,
        },
        {
            title: t("apps.shareTitle"),
            text1: t("apps.shareText1"),
            text2: t("apps.shareText2"),
            art: (
                <Image
                    src="/share-illustration.svg"
                    alt=""
                    width={160}
                    height={160}
                    fit="contain"
                />
            ),
        },
    ]

    return (
        <PageShell header={<IntroHeader />} footer={<IntroFooter />}>
            <Column data-language={language}>
                <Container maxWidth="76rem" paddingInline="large" paddingBlock="extra-extra-large">
                    <Card variant="elevated" padding="extra-large">
                        <Grid
                            columns={{ compact: 1, medium: 1, expanded: 2, large: 2, extraLarge: 2 }}
                            gap="extra-extra-large"
                        >
                            <GridItem span={1}>
                                <Column align="center" justify="center">
                                    <LogoMark size={220} title={t("appBar.title")} />
                                </Column>
                            </GridItem>
                            <GridItem span={1}>
                                <Column align="center" justify="center" gap="large">
                                    <Column align="center" gap="small">
                                        <Row align="center" justify="center" wrap gap="small">
                                            <Typography variant="h1" align="center">
                                                {t("home.titleLead")}
                                            </Typography>
                                            <Typography variant="h1" as="span" align="center" color="primary">
                                                {t("home.titleAccent")}
                                            </Typography>
                                        </Row>
                                        <Typography variant="title-large" color="secondary">
                                            Natiq Quran
                                        </Typography>
                                    </Column>
                                    <VerseTicker />
                                    <Button onClick={() => navigate("/search")}>{t("intro.openApp")}</Button>
                                </Column>
                            </GridItem>
                        </Grid>
                    </Card>
                </Container>

                <Container maxWidth="76rem" paddingInline="large" paddingBlock="extra-extra-large">
                    <Column gap="extra-extra-large">
                        {introductions.map((section, index) => {
                            const copy = (
                                <GridItem span={1}>
                                    <Column gap="small" justify="center">
                                        <Typography variant="h2">{section.title}</Typography>
                                        <Typography color="secondary">{section.text1}</Typography>
                                        <Typography color="secondary">{section.text2}</Typography>
                                    </Column>
                                </GridItem>
                            )
                            const art = (
                                <GridItem span={1}>
                                    <Column align="center" justify="center">
                                        <Typography as="span" color="primary">
                                            {section.art}
                                        </Typography>
                                    </Column>
                                </GridItem>
                            )

                            return (
                                <Card key={section.title} variant="filled" padding="large">
                                    <Grid
                                        columns={{ compact: 1, medium: 1, expanded: 2, large: 2, extraLarge: 2 }}
                                        gap="large"
                                    >
                                        {index % 2 === 1 ? (
                                            <>
                                                {art}
                                                {copy}
                                            </>
                                        ) : (
                                            <>
                                                {copy}
                                                {art}
                                            </>
                                        )}
                                    </Grid>
                                </Card>
                            )
                        })}
                    </Column>
                </Container>
            </Column>
        </PageShell>
    )
}
