type BeforeInstallPromptEvent = Event & {
    prompt: () => Promise<void>
    userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>
}

type InstallPromptState = {
    canInstall: boolean
    canPrompt: boolean
}

const listeners = new Set<() => void>()

let deferredPrompt: BeforeInstallPromptEvent | null = null
let canInstall = false
let canPrompt = false
let listening = false
let snapshot: InstallPromptState = { canInstall: false, canPrompt: false }

function emit() {
    snapshot = { canInstall, canPrompt }
    listeners.forEach((listener) => listener())
}

function isAndroidBrowser() {
    return typeof navigator !== "undefined" && /android/i.test(navigator.userAgent)
}

function onBeforeInstall(event: Event) {
    const promptEvent = event as BeforeInstallPromptEvent
    deferredPrompt = promptEvent
    canInstall = true

    if (!isAndroidBrowser()) {
        promptEvent.preventDefault()
        canPrompt = true
    } else {
        canPrompt = false
    }

    emit()
}

function onAppInstalled() {
    deferredPrompt = null
    canInstall = false
    canPrompt = false
    emit()
}

export function startInstallPromptListener() {
    if (listening || typeof window === "undefined") return
    listening = true
    window.addEventListener("beforeinstallprompt", onBeforeInstall)
    window.addEventListener("appinstalled", onAppInstalled)
}

export function subscribeInstallPrompt(listener: () => void) {
    startInstallPromptListener()
    listeners.add(listener)
    return () => {
        listeners.delete(listener)
    }
}

export function getInstallPromptSnapshot(): InstallPromptState {
    return snapshot
}

export async function promptInstall() {
    if (!deferredPrompt || !canPrompt) return { started: false as const }
    await deferredPrompt.prompt()
    const choice = await deferredPrompt.userChoice
    deferredPrompt = null
    canInstall = false
    canPrompt = false
    emit()
    return { started: true as const, outcome: choice.outcome }
}
