import { Outlet } from "react-router-dom"

import { Column, PageShell, Row } from "@yakad/ui"

import { FullScreenPlayer } from "@/components/app/FullScreenPlayer"
import { MusicPlayer } from "@/components/app/MusicPlayer"
import { AppNavigation } from "@/components/chrome/AppNavigation"
import { usePlayer } from "@/contexts/player"
import { PlayerProvider } from "@/contexts/playerContext"
import { useWindowWidthClass } from "@/hooks/useWindowWidthClass"

function PlayerDock() {
    const { open, expanded } = usePlayer()

    return (
        <>
            {open && !expanded ? (
                <div className="natiq-search-player-dock">
                    <MusicPlayer />
                </div>
            ) : null}
            <FullScreenPlayer />
        </>
    )
}

function AppLayoutShell() {
    const widthClass = useWindowWidthClass()
    const compact = widthClass === "compact" || widthClass === "medium"

    if (compact) {
        return (
            <PageShell
                footer={
                    <div className="natiq-compact-nav">
                        <AppNavigation itemLayout={widthClass === "medium" ? "horizontal" : "vertical"} />
                    </div>
                }
            >
                <Outlet />
                <PlayerDock />
            </PageShell>
        )
    }

    return (
        <PageShell>
            <Row align="stretch" gap="none" className="natiq-app-desktop">
                <AppNavigation variant="rail" />
                <Column className="natiq-app-desktop-main">
                    <Outlet />
                    <PlayerDock />
                </Column>
            </Row>
        </PageShell>
    )
}

export default function AppLayout() {
    return (
        <PlayerProvider>
            <AppLayoutShell />
        </PlayerProvider>
    )
}
