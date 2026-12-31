import { useContext } from "react"

import { UpdateContext } from "@/contexts/update"

export function useAppUpdate() {
    const value = useContext(UpdateContext)
    if (!value) {
        throw new Error("useAppUpdate must be used within UpdateProvider")
    }
    return value
}
