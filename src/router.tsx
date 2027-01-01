import { lazy, Suspense, useEffect, type ReactNode } from "react"
import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
    useLocation,
    useParams,
} from "react-router-dom"

import { Center } from "@yakad/ui"
import { LoadingIndicator } from "@yakad/ui"

import { EitaaMiniAppBridge } from "@/components/features/eitaa/EitaaMiniAppBridge"
import { DEFAULT_INTRO_LANGUAGE } from "@/config/routing"
import { useSettings } from "@/contexts/settings"
import { resolveLanguage } from "@/core/i18n"
import { appPath, isRouteLanguage } from "@/core/routing/paths"
import AppLayout from "@/layouts/AppLayout"

const AppsView = lazy(() => import("@/views/AppsView"))
const BookmarksView = lazy(() => import("@/views/BookmarksView"))
const CorrectionView = lazy(() => import("@/views/CorrectionView"))
const HomeView = lazy(() => import("@/views/HomeView"))
const IframeView = lazy(() => import("@/views/IframeView"))
const IntroView = lazy(() => import("@/views/IntroView"))
const LaunchView = lazy(() => import("@/views/LaunchView"))
const NotFoundView = lazy(() => import("@/views/NotFoundView"))
const ProfileView = lazy(() => import("@/views/ProfileView"))
const QuranSurahView = lazy(() => import("@/views/QuranSurahView"))
const QuranView = lazy(() => import("@/views/QuranView"))
const SearchView = lazy(() => import("@/views/SearchView"))
const SettingsView = lazy(() => import("@/views/SettingsView"))

function RouteFallback() {
    return (
        <Center minHeight="40dvh">
            <LoadingIndicator />
        </Center>
    )
}

function IntroRoute() {
    const { lang } = useParams()
    if (!isRouteLanguage(lang)) return <NotFoundView />
    if (lang === DEFAULT_INTRO_LANGUAGE) return <Navigate to="/" replace />
    return <IntroView language={lang} />
}

function LanguageGuard({ children }: { children: ReactNode }) {
    const { lang } = useParams()
    if (!isRouteLanguage(lang)) return <NotFoundView />
    return children
}

function LanguageRouteSync() {
    const location = useLocation()
    const [settings, setSettings] = useSettings()
    const lang = location.pathname.split("/").filter(Boolean)[0]

    useEffect(() => {
        if (location.pathname === "/") {
            if (settings.language !== DEFAULT_INTRO_LANGUAGE) {
                setSettings({ ...settings, language: DEFAULT_INTRO_LANGUAGE })
            }
            return
        }

        if (isRouteLanguage(lang) && settings.language !== lang) {
            setSettings({ ...settings, language: lang })
        }
    }, [lang, location.pathname, setSettings, settings])

    return null
}

function LegacyRedirect({ segment }: { segment: string }) {
    const [settings] = useSettings()
    const language = resolveLanguage(settings.language)
    return <Navigate to={appPath(language, segment)} replace />
}

export default function AppRouter() {
    return (
        <BrowserRouter>
            <EitaaMiniAppBridge />
            <LanguageRouteSync />
            <Suspense fallback={<RouteFallback />}>
                <Routes>
                    <Route path="/launch" element={<LaunchView />} />
                    <Route path="/iframe" element={<IframeView />} />
                    <Route path="/correction" element={<CorrectionView />} />
                    <Route path="/" element={<IntroView language={DEFAULT_INTRO_LANGUAGE} />} />
                    <Route path="/:lang">
                        <Route index element={<IntroRoute />} />
                        <Route
                            element={
                                <LanguageGuard>
                                    <AppLayout />
                                </LanguageGuard>
                            }
                        >
                            <Route path="home" element={<HomeView />} />
                            <Route path="search" element={<SearchView />} />
                            <Route path="apps" element={<AppsView />} />
                            <Route path="quran" element={<QuranView />} />
                            <Route path="quran/surah/:surahRef" element={<QuranSurahView />} />
                            <Route path="profile" element={<ProfileView />} />
                            <Route path="bookmarks" element={<BookmarksView />} />
                            <Route path="settings" element={<SettingsView />} />
                        </Route>
                    </Route>
                    <Route path="/home" element={<LegacyRedirect segment="home" />} />
                    <Route path="/search" element={<LegacyRedirect segment="search" />} />
                    <Route path="/apps" element={<LegacyRedirect segment="apps" />} />
                    <Route path="/quran" element={<LegacyRedirect segment="quran" />} />
                    <Route path="/settings" element={<LegacyRedirect segment="settings" />} />
                    <Route path="/profile" element={<LegacyRedirect segment="profile" />} />
                    <Route path="/bookmarks" element={<LegacyRedirect segment="bookmarks" />} />
                    <Route path="/ecosystem" element={<Navigate to="/" replace />} />
                    <Route path="/launcher" element={<LegacyRedirect segment="search" />} />
                    <Route path="/launcher/apps" element={<LegacyRedirect segment="apps" />} />
                    <Route path="/launcher/settings" element={<LegacyRedirect segment="settings" />} />
                    <Route path="*" element={<NotFoundView />} />
                </Routes>
            </Suspense>
        </BrowserRouter>
    )
}
