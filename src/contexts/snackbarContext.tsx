import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react"

import { Snackbar } from "@yakad/ui/client"

import {
    SnackbarContext,
    type SnackbarContextValue,
    type SnackbarOptions,
} from "@/contexts/snackbar"

type SnackbarEntry = SnackbarOptions & {
    id: string
}

function SnackbarHostItem({
    entry,
    onDismiss,
}: {
    entry: SnackbarEntry
    onDismiss: (id: string) => void
}) {
    useEffect(() => {
        if (entry.duration === 0) return
        const timeout = window.setTimeout(() => onDismiss(entry.id), Math.max(1000, entry.duration ?? 5000))
        return () => window.clearTimeout(timeout)
    }, [entry.duration, entry.id, onDismiss])

    return (
        <Snackbar
            message={entry.message}
            action={entry.action}
            variant={entry.variant}
            onDismiss={() => onDismiss(entry.id)}
        />
    )
}

export function SnackbarProvider({ children }: { children: ReactNode }) {
    const [entries, setEntries] = useState<SnackbarEntry[]>([])
    const sequence = useRef(0)

    const dismissSnackbar = useCallback((id: string) => {
        setEntries((current) => current.filter((entry) => entry.id !== id))
    }, [])

    const enqueueSnackbar = useCallback((options: SnackbarOptions) => {
        const id = `natiq-snackbar-${++sequence.current}`
        setEntries((current) => [...current, { ...options, id }])
        return id
    }, [])

    const clearSnackbars = useCallback(() => {
        setEntries([])
    }, [])

    const value = useMemo<SnackbarContextValue>(
        () => ({ enqueueSnackbar, dismissSnackbar, clearSnackbars }),
        [enqueueSnackbar, dismissSnackbar, clearSnackbars],
    )

    return (
        <SnackbarContext.Provider value={value}>
            {children}
            <div className="natiq-snackbar-viewport" role="region" aria-label="Notifications">
                {entries.slice(0, 1).map((entry) => (
                    <SnackbarHostItem key={entry.id} entry={entry} onDismiss={dismissSnackbar} />
                ))}
            </div>
        </SnackbarContext.Provider>
    )
}
