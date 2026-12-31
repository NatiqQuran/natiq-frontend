import { useTranslation } from "react-i18next"

import { Column, List, ListItem, Row, Typography } from "@yakad/ui"
import { Button, Card, Chip } from "@yakad/ui/client"
import { Material } from "@yakad/symbols"

import { useHealth } from "@/hooks/useHealth"

export function HealthPanel() {
    const { t } = useTranslation()
    const { cluster, connection, refresh } = useHealth()
    const servers = cluster?.servers ?? []

    return (
        <Card variant="filled" padding="large">
            <Column gap="medium">
                <Row align="center" justify="between" gap="medium">
                    <Column gap="micro">
                        <Typography variant="title-medium">{t("settings.health")}</Typography>
                        <Typography variant="body-medium" color="secondary">
                            {t(`status.${connection === "connecting" ? "connecting" : connection}`)}
                        </Typography>
                    </Column>
                    <Button variant="tonal" onClick={() => void refresh()}>
                        {t("common.retry")}
                    </Button>
                </Row>

                {servers.length === 0 ? (
                    <Typography variant="body-medium" color="secondary">
                        {t("status.connecting")}
                    </Typography>
                ) : (
                    <List label={t("status.servers")} dividers>
                        {servers.map((server) => (
                            <ListItem
                                key={server.url}
                                headline={server.url}
                                supporting={
                                    server.status === "offline"
                                        ? t("status.unreachable")
                                        : t("status.latency", { ms: server.latencyMs ?? 0 })
                                }
                                leading={<Material icon={server.status === "offline" ? "cloud_off" : "cloud_done"} />}
                                trailing={
                                    <Chip variant="assist" disabled>
                                        {server.status}
                                    </Chip>
                                }
                            />
                        ))}
                    </List>
                )}
            </Column>
        </Card>
    )
}
