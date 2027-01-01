import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { useLocation, useNavigate } from "react-router-dom"

import { Material } from "@yakad/symbols"
import { Column, List, ListItem, Typography } from "@yakad/ui"
import {
    Button,
    Menu,
    MenuContent,
    MenuItemIndicator,
    MenuRadioGroup,
    MenuRadioItem,
    MenuTrigger,
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@yakad/ui/client"

import { useSettings } from "@/contexts/settings"
import { resolveLanguage, SUPPORTED_LANGS, type AppLanguage } from "@/core/i18n"
import { replaceLanguageInPath } from "@/core/routing/paths"

type LanguagePickerProps = {
    variant?: "list" | "menu" | "select" | "card"
}

const LANGUAGE_OPTIONS: { code: AppLanguage; labelKey?: string; label?: string }[] = [
    { code: "system", labelKey: "common.systemLanguage" },
    ...SUPPORTED_LANGS.map((language) => ({ code: language.code, label: language.label })),
]

export function LanguagePicker({ variant = "list" }: LanguagePickerProps) {
    const { t } = useTranslation()
    const [settings, setSettings] = useSettings()
    const navigate = useNavigate()
    const location = useLocation()
    const [selectOpen, setSelectOpen] = useState(false)
    const selectTriggerRef = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        if (!selectOpen) return

        const onPointerDown = (event: PointerEvent) => {
            const target = event.target
            if (!(target instanceof Node)) return
            if (selectTriggerRef.current?.contains(target)) return
            if (target instanceof Element && target.closest('[data-slot="select-content"]')) return
            setSelectOpen(false)
        }

        document.addEventListener("pointerdown", onPointerDown, true)
        return () => document.removeEventListener("pointerdown", onPointerDown, true)
    }, [selectOpen])

    const setLanguage = (language: AppLanguage) => {
        setSettings({ ...settings, language })
        const resolved = resolveLanguage(language)
        navigate(`${replaceLanguageInPath(location.pathname, resolved)}${location.search}`)
    }

    const optionLabel = (option: (typeof LANGUAGE_OPTIONS)[number]) =>
        option.label ?? t(option.labelKey ?? "common.systemLanguage")

    const currentLabel =
        settings.language === "system"
            ? t("common.systemLanguage")
            : SUPPORTED_LANGS.find((language) => language.code === settings.language)?.label ?? settings.language

    if (variant === "select" || variant === "card") {
        return (
            <Select
                value={settings.language}
                open={selectOpen}
                onOpenChange={setSelectOpen}
                onValueChange={(value) => setLanguage(value as AppLanguage)}
            >
                <SelectTrigger
                    ref={selectTriggerRef}
                    aria-label={t("settings.language")}
                    className={variant === "card" ? "natiq-settings-select-card" : "natiq-settings-select"}
                >
                    {variant === "card" ? (
                        <span className="natiq-settings-select-value">
                            <Material icon="language" />
                            <SelectValue placeholder={currentLabel} />
                        </span>
                    ) : (
                        <SelectValue placeholder={currentLabel} />
                    )}
                </SelectTrigger>
                <SelectContent>
                    {LANGUAGE_OPTIONS.map((option) => (
                        <SelectItem key={option.code} value={option.code}>
                            {optionLabel(option)}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        )
    }

    if (variant === "menu") {
        return (
            <Menu>
                <MenuTrigger asChild>
                    <Button variant="outlined" aria-label={t("settings.language")}>
                        <Material icon="language" />
                        {currentLabel}
                    </Button>
                </MenuTrigger>
                <MenuContent align="start">
                    <MenuRadioGroup
                        value={settings.language}
                        onValueChange={(value) => setLanguage(value as AppLanguage)}
                    >
                        {LANGUAGE_OPTIONS.map((option) => (
                            <MenuRadioItem key={option.code} value={option.code}>
                                <MenuItemIndicator>
                                    <Material icon="check" size="small" />
                                </MenuItemIndicator>
                                {optionLabel(option)}
                            </MenuRadioItem>
                        ))}
                    </MenuRadioGroup>
                </MenuContent>
            </Menu>
        )
    }

    return (
        <Column gap="small">
            <List label={t("settings.language")} dividers>
                {LANGUAGE_OPTIONS.map((option) => {
                    const selected = settings.language === option.code
                    return (
                        <ListItem
                            key={option.code}
                            headline={optionLabel(option)}
                            supporting={option.code === "system" ? t("settings.languageSystemHint") : option.code.toUpperCase()}
                            selected={selected}
                            interactive
                            trailing={selected ? <Material icon="check_circle" /> : undefined}
                            onClick={() => setLanguage(option.code)}
                        />
                    )
                })}
            </List>
            <Typography variant="body-small" color="secondary">
                {t("settings.languageHint")}
            </Typography>
        </Column>
    )
}
