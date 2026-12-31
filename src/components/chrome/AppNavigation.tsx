import { useTranslation } from "react-i18next"

import { Material } from "@yakad/symbols"
import {
    NavigationBar,
    NavigationBarItem,
    NavigationBarList,
    NavigationRail,
} from "@yakad/ui/client"

import { APP_TABS } from "@/config/nav"
import { appPath } from "@/core/routing/paths"
import { useAppNavigation } from "@/hooks/useAppNavigation"

type AppNavigationProps = {
    variant?: "bar" | "rail"
    itemLayout?: "vertical" | "horizontal"
}

export function AppNavigation({ variant = "bar", itemLayout = "vertical" }: AppNavigationProps) {
    const { t } = useTranslation()
    const { go, isActive, language } = useAppNavigation()

    const items = APP_TABS.map((tab) => (
        <NavigationBarItem
            key={tab.id}
            href={appPath(language, tab.segment)}
            icon={<Material icon={tab.icon} />}
            label={t(tab.labelKey)}
            active={isActive(tab.segment)}
            onClick={go(tab.segment)}
        />
    ))

    if (variant === "rail") {
        return (
            <NavigationRail label={t("appBar.title")} size="compact">
                {items}
            </NavigationRail>
        )
    }

    return (
        <NavigationBar aria-label={t("appBar.title")} itemLayout={itemLayout}>
            <NavigationBarList>{items}</NavigationBarList>
        </NavigationBar>
    )
}
