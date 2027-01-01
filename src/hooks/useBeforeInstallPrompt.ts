import { useCallback, useSyncExternalStore } from "react"

import {
    getInstallPromptSnapshot,
    promptInstall,
    subscribeInstallPrompt,
} from "@/core/pwa/installPrompt"

const EMPTY_INSTALL_PROMPT = { canInstall: false, canPrompt: false }

export function useBeforeInstallPrompt() {
    const snapshot = useSyncExternalStore(
        subscribeInstallPrompt,
        getInstallPromptSnapshot,
        () => EMPTY_INSTALL_PROMPT,
    )

    const triggerInstall = useCallback(() => promptInstall(), [])

    return {
        canInstall: snapshot.canInstall,
        canPrompt: snapshot.canPrompt,
        triggerInstall,
    }
}
