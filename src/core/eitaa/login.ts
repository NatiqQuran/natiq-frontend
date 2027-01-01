import { loginWithEitaaInitData, type AuthRequestError } from "@/api/auth"
import type { AuthSession } from "@/core/auth/session"
import { getEitaaClient, readEitaaInitData } from "@/core/eitaa/detect"

export type EitaaLoginResult =
    | { status: "skipped" }
    | { status: "ok"; session: AuthSession }
    | { status: "error"; error: AuthRequestError | Error }

let inFlight: Promise<EitaaLoginResult> | null = null

export async function loginInsideEitaa(): Promise<EitaaLoginResult> {
    const webApp = getEitaaClient()
    if (!webApp) return { status: "skipped" }

    if (inFlight) return inFlight

    inFlight = (async () => {
        const initData = readEitaaInitData(webApp)
        try {
            const session = await loginWithEitaaInitData(initData)
            return { status: "ok", session } satisfies EitaaLoginResult
        } catch (error) {
            return {
                status: "error",
                error: error instanceof Error ? error : new Error("Eitaa login failed."),
            } satisfies EitaaLoginResult
        } finally {
            inFlight = null
        }
    })()

    return inFlight
}

export function resetEitaaLoginForTests(): void {
    inFlight = null
}
