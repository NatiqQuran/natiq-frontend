import React from "react"
import ReactDOM from "react-dom/client"

import "@yakad/ui/styles.css"

import App from "@/App"
import { ErrorBoundary } from "@/components/chrome/ErrorFallback"
import { validateRequiredEnv } from "@/config/env"
import { colorForSource } from "@/config/platform"
import { readLaunchSource } from "@/core/platform/launchSource"
import { hydrateSettings } from "@/core/preferences/settings"
import { applyAppTheme } from "@/core/theme/applyTheme"
import { startInstallPromptListener } from "@/core/pwa/installPrompt"
import "@/core/i18n"
import "@/styles/app.css"

const bootSettings = hydrateSettings()
applyAppTheme(bootSettings.themeMode, colorForSource(readLaunchSource()))
startInstallPromptListener()

document.addEventListener(
    "wheel",
    (event) => {
        if (event.ctrlKey) event.preventDefault()
    },
    { passive: false },
)

document.addEventListener(
    "touchmove",
    (event) => {
        if (event.touches.length > 1) event.preventDefault()
    },
    { passive: false },
)

let lastTouchEnd = 0
document.addEventListener(
    "touchend",
    (event) => {
        const now = Date.now()
        if (now - lastTouchEnd <= 300) event.preventDefault()
        lastTouchEnd = now
    },
    { passive: false },
)

const rootElement = document.getElementById("root")!

if (!validateRequiredEnv()) {
    rootElement.innerHTML = `
        <div class="natiq-boot-error">
            <h1>Configuration error</h1>
            <p>Required environment variables are missing. Check the browser console and .env.example.</p>
        </div>
    `
} else {
    try {
        ReactDOM.createRoot(rootElement).render(
            <React.StrictMode>
                <ErrorBoundary>
                    <App />
                </ErrorBoundary>
            </React.StrictMode>,
        )
    } catch (error) {
        console.error("[main] Fatal error while mounting the app:", error)
        rootElement.innerHTML = `
            <div class="natiq-boot-error">
                <h1>Something went wrong</h1>
                <p>The app failed to start. Check the browser console for details.</p>
            </div>
        `
    }
}
