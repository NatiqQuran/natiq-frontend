import { createContext, useContext, type ReactNode } from "react"

export type SnackbarVariant = "standard" | "success" | "warning" | "error"

export type SnackbarAction = {
    label: string
    onAction: () => void
}

export type SnackbarOptions = {
    message: ReactNode
    action?: SnackbarAction
    duration?: number
    variant?: SnackbarVariant
}

export type SnackbarContextValue = {
    enqueueSnackbar: (options: SnackbarOptions) => string
    dismissSnackbar: (id: string) => void
    clearSnackbars: () => void
}

export const SnackbarContext = createContext<SnackbarContextValue | null>(null)

export function useSnackbar(): SnackbarContextValue {
    const context = useContext(SnackbarContext)
    if (!context) {
        throw new Error("useSnackbar must be used within SnackbarProvider")
    }
    return context
}
