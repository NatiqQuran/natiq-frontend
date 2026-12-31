const ALLOWED_HOST_SUFFIXES = [".natiq.org", ".natiq.net", ".natiq.ir"]

export function isAllowedEmbedUrl(value: string, baseDomain: string): boolean {
    try {
        const parsed = new URL(value)
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return false
        if (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") return true
        if (parsed.hostname === baseDomain || parsed.hostname.endsWith(`.${baseDomain}`)) return true
        return ALLOWED_HOST_SUFFIXES.some((suffix) => parsed.hostname === suffix.slice(1) || parsed.hostname.endsWith(suffix))
    } catch {
        return false
    }
}
