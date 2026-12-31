export const APP_TABS = [
    { id: "home", segment: "home", icon: "home", labelKey: "nav.home" },
    { id: "search", segment: "search", icon: "search", labelKey: "nav.search" },
    { id: "bookmarks", segment: "bookmarks", icon: "bookmark", labelKey: "nav.bookmarks" },
    { id: "settings", segment: "settings", icon: "settings", labelKey: "nav.settings" },
] as const

export type AppTabId = (typeof APP_TABS)[number]["id"]
