import { useEffect, useState, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ExploreStays from './components/ExploreStays'
import CompareStays from './components/CompareStays'
import HowItWorks from './components/HowItWorks'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import ContactModal from './components/ContactModal'
import { STAYS, type Stay } from './data/stays'
import AppShell from './components/AppShell'
import { ErrorBoundary } from './components/common/ErrorBoundary'
import { useSavedStays } from './utils/savedStays'
import { useComparedStays } from './utils/compareStays'
import { requestUserLocation } from './utils/geoLocation'

export type CompareState = string[]

const Login = lazy(() => import('./pages/Login'))
const MapView = lazy(() => import('./pages/app/MapView'))
const LegalPage = lazy(() => import('./pages/LegalPage'))
const ExploreView = lazy(() => import('./pages/app/ExploreView'))
const SavedView = lazy(() => import('./pages/app/SavedView'))
const CompareView = lazy(() => import('./pages/app/CompareView'))
const ProfileView = lazy(() => import('./pages/app/ProfileView'))
const PropertyDetailView = lazy(() => import('./pages/app/PropertyDetailView'))
const NotFound = lazy(() => import('./pages/NotFound'))

/** Restores scroll to top on route change (anchor hashes handled by the browser) */
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // let the browser settle on the anchor after paint
      requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
      return
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function LandingPage() {
  const [compare, toggleCompare, , clearCompare] = useComparedStays()
  const [shortlist, toggleShortlist] = useSavedStays()
  const [contactStay, setContactStay] = useState<Stay | null>(null)

  return (
    <main className="min-h-screen bg-ivory-100">
      <Navbar />
      <Hero />
      <ExploreStays
        compare={compare}
        toggleCompare={toggleCompare}
        shortlist={shortlist}
        toggleShortlist={toggleShortlist}
        onContact={setContactStay}
      />
      <CompareStays
        compare={compare}
        toggleCompare={toggleCompare}
        clearCompare={clearCompare}
        onContact={setContactStay}
      />
      <HowItWorks />
      <FinalCTA />
      <Footer />
      <ContactModal stay={contactStay} onClose={() => setContactStay(null)} />
    </main>
  )
}

function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F7F3]">
      <div className="flex items-center gap-2.5">
        <span className="size-2.5 animate-pulse rounded-full bg-[#223D2F]" />
        <p className="font-sans text-lg font-extrabold tracking-tight text-[#1C2E24]">
          PGStay
        </p>
      </div>
    </div>
  )
}

export default function App() {
  useEffect(() => {
    // Non-blocking geolocation prompt on app open so nearby stays sort instantaneously
    void requestUserLocation()
  }, [])

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollToTop />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/map" element={<MapView />} />
              <Route path="/legal" element={<LegalPage />} />
              <Route path="/legal/:section" element={<LegalPage />} />
              <Route path="/profile" element={<ProfileView />} />

              {/* Main Application Shell */}
              <Route element={<AppShell />}>
                <Route path="/explore" element={<ExploreView />} />
                <Route path="/saved" element={<SavedView />} />
                <Route path="/compare" element={<CompareView />} />
                <Route path="/property/:id" element={<PropertyDetailView />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </MotionConfig>
    </ErrorBoundary>
  )
}
