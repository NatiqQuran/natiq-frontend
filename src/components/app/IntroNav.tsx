import type { MouseEvent } from "react"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

import { Material } from "@yakad/symbols"
import {
    NavigationBar,
    NavigationBarItem,
    NavigationBarList,
    NavigationRail,
} from "@yakad/ui/client"

import { appPath, introPath } from "@/core/routing/paths"

type IntroNavProps = {
    language: string
    variant: "bar" | "rail"
}

const ITEMS = [
    { id: "home", icon: "home", labelKey: "nav.home", segment: "" },
    { id: "search", icon: "search", labelKey: "nav.search", segment: "search" },
    { id: "bookmarks", icon: "bookmark", labelKey: "nav.bookmarks", segment: "bookmarks" },
] as const

export function IntroNav({ language, variant }: IntroNavProps) {
    const { t } = useTranslation()
    const navigate = useNavigate()

    const items = ITEMS.map((item) => {
        const href = item.segment ? appPath(language, item.segment) : introPath(language)
        const open = (event: MouseEvent<HTMLAnchorElement>) => {
            event.preventDefault()
            navigate(href)
        }

        return (
            <NavigationBarItem
                key={item.id}
                href={href}
                icon={<Material icon={item.icon} />}
                label={t(item.labelKey)}
                active={item.id === "home"}
                onClick={open}
            />
        )
    })

    if (variant === "rail") {
        return (
            <NavigationRail label={t("nav.home")} size="compact">
                {items}
            </NavigationRail>
        )
    }

    return (
        <NavigationBar aria-label={t("nav.home")}>
            <NavigationBarList>{items}</NavigationBarList>
        </NavigationBar>
    )
}
