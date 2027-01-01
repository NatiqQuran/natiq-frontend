export type EitaaColorScheme = "light" | "dark"

export type EitaaThemeParams = {
    bg_color?: string
    text_color?: string
    hint_color?: string
    link_color?: string
    button_color?: string
    button_text_color?: string
    secondary_bg_color?: string
    header_bg_color?: string
    accent_text_color?: string
    section_bg_color?: string
    section_header_text_color?: string
    section_separator_color?: string
    subtitle_text_color?: string
    destructive_text_color?: string
    bottom_bar_bg_color?: string
}

export type EitaaSafeAreaInset = {
    top: number
    bottom: number
    left: number
    right: number
}

export type EitaaWebAppUser = {
    id: number
    first_name: string
    last_name?: string
    language_code?: string
    allows_write_to_pm?: boolean
}

/** Display-only payload. Never use this object for authentication. */
export type EitaaInitDataUnsafe = {
    query_id?: string
    user?: EitaaWebAppUser
    chat_type?: string
    chat_instance?: string
    start_param?: string
    auth_date?: number
    device_id?: string
    hash?: string
}

export type EitaaBackButton = {
    isVisible: boolean
    show: () => void
    hide: () => void
    onClick: (callback: () => void) => void
    offClick: (callback: () => void) => void
}

export type EitaaOpenLinkOptions = {
    try_instant_view?: boolean
    try_browser?: boolean
}

export type EitaaEventHandler = (...args: unknown[]) => void

export type EitaaWebApp = {
    initData: string
    initDataUnsafe: EitaaInitDataUnsafe
    version: string
    platform: string
    colorScheme: EitaaColorScheme
    themeParams: EitaaThemeParams
    isExpanded: boolean
    safeAreaInset?: EitaaSafeAreaInset
    contentSafeAreaInset?: EitaaSafeAreaInset
    BackButton: EitaaBackButton
    ready: () => void
    expand: () => void
    close: () => void
    openLink: (url: string, options?: EitaaOpenLinkOptions) => void
    setHeaderColor: (color: string) => void
    setBackgroundColor: (color: string) => void
    onEvent: (eventType: string, handler: EitaaEventHandler) => void
    offEvent: (eventType: string, handler: EitaaEventHandler) => void
}

export type EitaaNamespace = {
    WebApp?: EitaaWebApp
}

declare global {
    interface Window {
        Eitaa?: EitaaNamespace
    }
}
