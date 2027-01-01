import path from "node:path"

import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { VitePWA } from "vite-plugin-pwa"

import { appMeta } from "./src/config/app.meta.ts"

export default defineConfig({
    resolve: {
        alias: {
            "@": path.resolve(import.meta.dirname, "./src"),
        },
    },
    plugins: [
        react(),
        VitePWA({
            registerType: "prompt",
            includeAssets: [
                "favicon.ico",
                "logo192.png",
                "logo512.png",
                "logo192-maskable.png",
                "logo512-maskable.png",
                "apple-touch-icon.png",
                "logoicon.svg",
            ],
            manifest: {
                name: appMeta.name,
                short_name: appMeta.shortName,
                description: appMeta.description,
                theme_color: appMeta.themeColor,
                background_color: appMeta.backgroundColor,
                display: "standalone",
                scope: "/",
                start_url: "/launch?source=pwa",
                icons: [
                    {
                        src: "/logo192.png",
                        sizes: "192x192",
                        type: "image/png",
                        purpose: "any",
                    },
                    {
                        src: "/logo512.png",
                        sizes: "512x512",
                        type: "image/png",
                        purpose: "any",
                    },
                    {
                        src: "/logo192-maskable.png",
                        sizes: "192x192",
                        type: "image/png",
                        purpose: "maskable",
                    },
                    {
                        src: "/logo512-maskable.png",
                        sizes: "512x512",
                        type: "image/png",
                        purpose: "maskable",
                    },
                ],
            },
        }),
    ],
})
