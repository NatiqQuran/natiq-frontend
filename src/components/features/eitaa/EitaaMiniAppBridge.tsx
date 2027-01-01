import { useEitaaMiniApp } from "@/hooks/useEitaaMiniApp"

/** Mounts Eitaa chrome, BackButton, and ready() inside the router. Renders nothing. */
export function EitaaMiniAppBridge() {
    useEitaaMiniApp()
    return null
}
