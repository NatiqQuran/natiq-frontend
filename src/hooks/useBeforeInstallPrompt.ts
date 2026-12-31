import { useCallback, useEffect, useState } from "react"

type BeforeInstallPromptEvent = Event & {
    prompt: () => Promise<void>
    userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>
}

export function useBeforeInstallPrompt() {
    const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
    const [canInstall, setCanInstall] = useState(false)

    useEffect(() => {
        const onBeforeInstall = (event: Event) => {
            event.preventDefault()
            setDeferredPrompt(event as BeforeInstallPromptEvent)
            setCanInstall(true)
        }

        window.addEventListener("beforeinstallprompt", onBeforeInstall)
        return () => window.removeEventListener("beforeinstallprompt", onBeforeInstall)
    }, [])

    const triggerInstall = useCallback(async () => {
        if (!deferredPrompt) return { started: false as const }
        await deferredPrompt.prompt()
        const choice = await deferredPrompt.userChoice
        setDeferredPrompt(null)
        setCanInstall(false)
        return { started: true as const, outcome: choice.outcome }
    }, [deferredPrompt])

    return { canInstall, triggerInstall }
}
