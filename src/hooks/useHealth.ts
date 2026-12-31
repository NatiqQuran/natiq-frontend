import { useContext } from "react"

import { HealthContext } from "@/contexts/health"

export function useHealth() {
    const value = useContext(HealthContext)
    if (!value) {
        throw new Error("useHealth must be used within HealthProvider")
    }
    return value
}
