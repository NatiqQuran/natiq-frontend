import { Component, type ErrorInfo, type ReactNode } from "react"
import { useTranslation } from "react-i18next"

import { Center, Column, Typography } from "@yakad/ui"

type ErrorFallbackProps = {
    title?: string
    body?: string
}

export function ErrorFallback({ title, body }: ErrorFallbackProps) {
    const { t } = useTranslation()

    return (
        <Center minHeight="100dvh">
            <Column align="center" gap="small">
                <Typography variant="h1" align="center">
                    {title ?? t("errors.title")}
                </Typography>
                <Typography variant="body-large" color="secondary" align="center">
                    {body ?? t("errors.body")}
                </Typography>
            </Column>
        </Center>
    )
}

type ErrorBoundaryProps = {
    children: ReactNode
}

type ErrorBoundaryState = {
    hasError: boolean
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    state: ErrorBoundaryState = { hasError: false }

    static getDerivedStateFromError(): ErrorBoundaryState {
        return { hasError: true }
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        console.error("[ErrorBoundary] Uncaught render error:", error, info.componentStack)
    }

    render() {
        if (this.state.hasError) {
            return <ErrorFallback />
        }

        return this.props.children
    }
}
