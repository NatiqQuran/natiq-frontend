import { useEffect } from "react"
import { useTranslation } from "react-i18next"

import { useSnackbar } from "@/contexts/snackbar"
import { useAppUpdate } from "@/hooks/useAppUpdate"

export function UpdateBanner() {
    const { t } = useTranslation()
    const { needRefresh, update } = useAppUpdate()
    const { enqueueSnackbar } = useSnackbar()

    useEffect(() => {
        if (!needRefresh) return
        enqueueSnackbar({
            message: t("update.available"),
            variant: "standard",
            duration: 0,
            action: {
                label: t("update.action"),
                onAction: () => {
                    void update()
                },
            },
        })
    }, [enqueueSnackbar, needRefresh, t, update])

    return null
}
