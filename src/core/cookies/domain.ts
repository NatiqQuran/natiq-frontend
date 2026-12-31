export function resolveCookieDomain(baseDomain: string, hostname = globalThis.location?.hostname): string | undefined {
    if (!hostname) return `.${baseDomain}`
    if (hostname === "localhost" || hostname === "127.0.0.1" || hostname.endsWith(".local")) {
        return undefined
    }
    return `.${baseDomain}`
}
