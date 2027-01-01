import { useEffect, useRef } from "react"
import { useTranslation } from "react-i18next"

import { useSnackbar } from "@/contexts/snackbar"
import { useHealth } from "@/hooks/useHealth"

export function ConnectionStatus() {
    const { t } = useTranslation()
    const { connection } = useHealth()
    const { enqueueSnackbar, clearSnackbars } = useSnackbar()
    const previous = useRef(connection)

    useEffect(() => {
        if (connection === "connecting" && previous.current === "connecting") {
            enqueueSnackbar({
                message: t("status.connecting"),
                variant: "standard",
                duration: 0,
            })
        }

        if (connection !== previous.current) {
            clearSnackbars()
            if (connection === "online") {
                enqueueSnackbar({
                    message: t("status.online"),
                    variant: "success",
                    duration: 1500,
                })
            } else if (connection === "offline") {
                enqueueSnackbar({
                    message: t("status.offline"),
                    variant: "error",
                    duration: 0,
                })
            } else if (connection === "disconnected") {
                enqueueSnackbar({
                    message: t("status.disconnected"),
                    variant: "warning",
                    duration: 0,
                })
            } else if (connection === "degraded") {
                enqueueSnackbar({
                    message: t("status.degraded"),
                    variant: "warning",
                    duration: 2500,
                })
            } else if (connection === "connecting") {
                enqueueSnackbar({
                    message: t("status.connecting"),
                    variant: "standard",
                    duration: 0,
                })
            }
        }

        previous.current = connection
    }, [clearSnackbars, connection, enqueueSnackbar, t])

    return null
}
