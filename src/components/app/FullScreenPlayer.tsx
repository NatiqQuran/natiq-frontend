import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"

import { Material } from "@yakad/symbols"
import { Column, Row, Typography } from "@yakad/ui"
import {
    BottomSheet,
    BottomSheetContent,
    BottomSheetDescription,
    BottomSheetTitle,
    Button,
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    IconButton,
    Menu,
    MenuContent,
    MenuItemIndicator,
    MenuRadioGroup,
    MenuRadioItem,
    MenuTrigger,
} from "@yakad/ui/client"

import { QURAN_PLAYER_SAMPLE } from "@/config/routing"
import { usePlayer, type ShuffleMode } from "@/contexts/player"
import { useWindowWidthClass } from "@/hooks/useWindowWidthClass"

const SPEEDS = [0.75, 1, 1.25, 1.5, 2]
const SHUFFLE_MODES: ShuffleMode[] = ["off", "shuffle", "repeat"]

const PLACEHOLDER_TEXT = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
    "Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod turpis, id tincidunt sapien risus a quam.",
    "Maecenas fermentum consequat mi. Donec fermentum. Pellentesque malesuada nulla a mi. Duis sapien sem, aliquet nec, commodo eget, consequat quis, neque. Aliquam faucibus, elit ut dictum aliquet, felis nisl adipiscing sapien, sed malesuada diam lacus eget erat.",
    "Cras mollis scelerisque nunc. Nullam arcu. Aliquam consequat. Curabitur augue lorem, dapibus quis, laoreet et, pretium ac, nisi. Aenean magna nisl, mollis quis, molestie eu, feugiat in, orci.",
    "In hac habitasse platea dictumst. Fusce a quam. Etiam ut purus mattis mauris sodales aliquam. Curabitur nisi. Quisque malesuada placerat nisl. Nam ipsum risus, rutrum vitae, vestibulum eu, molestie vel, lacus.",
]

function formatSpeed(speed: number) {
    return `${speed}x`
}

function PlayerSurface() {
    const { t } = useTranslation()
    const {
        playing,
        speed,
        shuffleMode,
        readingMode,
        setExpanded,
        setPlaying,
        setSpeed,
        setShuffleMode,
        setReadingMode,
    } = usePlayer()
    const [settingsOpen, setSettingsOpen] = useState(false)
    const playerRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLDivElement>(null)
    const swipeRef = useRef({ startY: 0, startedOnText: false, active: false, dragged: false })

    const cycleShuffle = () => {
        const index = SHUFFLE_MODES.indexOf(shuffleMode)
        setShuffleMode(SHUFFLE_MODES[(index + 1) % SHUFFLE_MODES.length])
    }

    const shuffleIcon = shuffleMode === "repeat" ? "repeat" : shuffleMode === "shuffle" ? "shuffle_on" : "shuffle"

    useEffect(() => {
        const player = playerRef.current
        if (!player) return

        const onPointerDown = (event: globalThis.PointerEvent) => {
            swipeRef.current = {
                startY: event.clientY,
                startedOnText: !!textRef.current?.contains(event.target as Node),
                active: true,
                dragged: false,
            }
        }

        const onPointerMove = (event: globalThis.PointerEvent) => {
            if (!swipeRef.current.active) return
            if (Math.abs(event.clientY - swipeRef.current.startY) > 8) {
                swipeRef.current.dragged = true
            }
        }

        const onPointerUp = (event: globalThis.PointerEvent) => {
            if (!swipeRef.current.active) return
            const delta = event.clientY - swipeRef.current.startY
            const textAtTop = (textRef.current?.scrollTop ?? 0) <= 0
            const startedOnText = swipeRef.current.startedOnText
            swipeRef.current.active = false
            if (delta > 72 && (!startedOnText || textAtTop)) {
                setReadingMode(false)
                setExpanded(false)
            }
        }

        player.addEventListener("pointerdown", onPointerDown)
        player.addEventListener("pointermove", onPointerMove)
        player.addEventListener("pointerup", onPointerUp)
        return () => {
            player.removeEventListener("pointerdown", onPointerDown)
            player.removeEventListener("pointermove", onPointerMove)
            player.removeEventListener("pointerup", onPointerUp)
        }
    }, [setExpanded, setReadingMode])

    const restoreControls = () => {
        if (readingMode && !swipeRef.current.dragged) {
            setReadingMode(false)
        }
    }

    return (
        <div
            ref={playerRef}
            className={readingMode ? "natiq-full-player natiq-full-player-reading" : "natiq-full-player"}
            onClick={restoreControls}
            onKeyDown={(event) => {
                if (!readingMode) return
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    setReadingMode(false)
                }
            }}
            role={readingMode ? "button" : undefined}
            tabIndex={readingMode ? 0 : undefined}
            aria-label={readingMode ? t("player.exitReading") : undefined}
        >
            {readingMode ? null : (
                <Row align="center" justify="between" className="natiq-full-player-header">
                    <IconButton
                        aria-label={t("player.collapse")}
                        variant="text"
                        onClick={() => {
                            setReadingMode(false)
                            setExpanded(false)
                        }}
                    >
                        <Material icon="keyboard_arrow_down" size={32} />
                    </IconButton>
                    <Column align="center" gap="micro" className="natiq-full-player-title">
                        <Typography variant="title-large" align="center">
                            {QURAN_PLAYER_SAMPLE.surahName}
                        </Typography>
                        <Typography variant="label-large" color="secondary" align="center">
                            {t("intro.ayah", { number: QURAN_PLAYER_SAMPLE.ayah })}
                        </Typography>
                    </Column>
                    <IconButton
                        aria-label={t("player.settings")}
                        variant="text"
                        onClick={() => setSettingsOpen(true)}
                    >
                        <Material icon="settings" size={32} />
                    </IconButton>
                </Row>
            )}

            <div className="natiq-full-player-text-wrap">
                <div ref={textRef} className="natiq-full-player-text">
                    {PLACEHOLDER_TEXT.map((paragraph) => (
                        <Typography key={paragraph} variant="body-large">
                            {paragraph}
                        </Typography>
                    ))}
                </div>
            </div>

            {readingMode ? (
                <div className="natiq-full-player-reading-exit">
                    <IconButton
                        aria-label={t("player.exitReading")}
                        variant="text"
                        onClick={() => setReadingMode(false)}
                    >
                        <Material icon="fullscreen_exit" />
                    </IconButton>
                </div>
            ) : (
                <Row align="center" justify="between" className="natiq-full-player-controls">
                    <IconButton aria-label={t("nav.profile")} variant="text">
                        <Material icon="person" />
                    </IconButton>
                    <Menu>
                        <MenuTrigger asChild>
                            <IconButton aria-label={t("player.speed")} variant="text" className="natiq-full-player-speed">
                                {formatSpeed(speed)}
                            </IconButton>
                        </MenuTrigger>
                        <MenuContent align="center">
                            <MenuRadioGroup
                                value={String(speed)}
                                onValueChange={(value) => setSpeed(Number(value))}
                            >
                                {SPEEDS.map((option) => (
                                    <MenuRadioItem key={option} value={String(option)}>
                                        <MenuItemIndicator>
                                            <Material icon="check" size="small" />
                                        </MenuItemIndicator>
                                        {formatSpeed(option)}
                                    </MenuRadioItem>
                                ))}
                            </MenuRadioGroup>
                        </MenuContent>
                    </Menu>
                    <IconButton
                        aria-label={playing ? t("intro.pause") : t("intro.play")}
                        variant="filled"
                        onClick={() => setPlaying(!playing)}
                    >
                        <Material icon={playing ? "pause" : "play_arrow"} size={32} />
                    </IconButton>
                    <IconButton
                        aria-label={t(`player.shuffle.${shuffleMode}`)}
                        variant="text"
                        onClick={cycleShuffle}
                    >
                        <Material icon={shuffleIcon} />
                    </IconButton>
                    <IconButton
                        aria-label={t("player.enterReading")}
                        variant="text"
                        onClick={() => setReadingMode(true)}
                    >
                        <Material icon="fullscreen" />
                    </IconButton>
                </Row>
            )}

            <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
                <DialogContent>
                    <DialogTitle>{t("player.settings")}</DialogTitle>
                    <DialogDescription>{t("player.settingsLead")}</DialogDescription>
                    <Column gap="small">
                        {SPEEDS.map((option) => (
                            <Button
                                key={option}
                                variant={option === speed ? "filled" : "text"}
                                onClick={() => setSpeed(option)}
                            >
                                {formatSpeed(option)}
                            </Button>
                        ))}
                    </Column>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export function FullScreenPlayer() {
    const { t } = useTranslation()
    const { expanded, setExpanded, setReadingMode } = usePlayer()
    const widthClass = useWindowWidthClass()
    const compact = widthClass === "compact" || widthClass === "medium"

    const onOpenChange = (open: boolean) => {
        setExpanded(open)
        if (!open) setReadingMode(false)
    }

    if (compact) {
        return (
            <BottomSheet open={expanded} onOpenChange={onOpenChange}>
                <BottomSheetContent size="full" className="natiq-full-player-sheet" dismissible>
                    <BottomSheetTitle className="natiq-visually-hidden">
                        {QURAN_PLAYER_SAMPLE.surahName}
                    </BottomSheetTitle>
                    <BottomSheetDescription className="natiq-visually-hidden">
                        {t("intro.ayah", { number: QURAN_PLAYER_SAMPLE.ayah })}
                    </BottomSheetDescription>
                    <PlayerSurface />
                </BottomSheetContent>
            </BottomSheet>
        )
    }

    return (
        <Dialog open={expanded} onOpenChange={onOpenChange}>
            <DialogContent className="natiq-full-player-dialog">
                <DialogTitle className="natiq-visually-hidden">
                    {QURAN_PLAYER_SAMPLE.surahName}
                </DialogTitle>
                <DialogDescription className="natiq-visually-hidden">
                    {t("intro.ayah", { number: QURAN_PLAYER_SAMPLE.ayah })}
                </DialogDescription>
                <PlayerSurface />
            </DialogContent>
        </Dialog>
    )
}
