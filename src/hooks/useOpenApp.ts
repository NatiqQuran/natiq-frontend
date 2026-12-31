import { useNavigate } from "react-router-dom"

import type { AppUrlKey } from "@/config/app"
import { openApp, openAppUrl } from "@/lib/openApp"

export function useOpenApp() {
    const navigate = useNavigate()

    return {
        openApp: (app: AppUrlKey) => openApp(app, navigate),
        openUrl: (url: string) => openAppUrl(url, navigate),
    }
}
