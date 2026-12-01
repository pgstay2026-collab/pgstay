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
import ExploreView from './pages/app/ExploreView'
import SavedView from './pages/app/SavedView'
import CompareView from './pages/app/CompareView'
import ProfileView from './pages/app/ProfileView'
import PropertyDetailView from './pages/app/PropertyDetailView'

import { useSavedStays } from './utils/savedStays'
import { useComparedStays } from './utils/compareStays'
import { requestUserLocation } from './utils/geoLocation'

export type CompareState = string[]

const Login = lazy(() => import('./pages/Login'))
const MapView = lazy(() => import('./pages/app/MapView'))
const LegalPage = lazy(() => import('./pages/LegalPage'))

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

function LoginFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory-100">
      <p className="font-stencil text-xl text-pine-800">YAHIN</p>
    </div>
  )
}

export default function App() {
  useEffect(() => {
    // Non-blocking geolocation prompt on app open so nearby stays sort instantaneously
    void requestUserLocation()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/login"
            element={
              <Suspense fallback={<LoginFallback />}>
                <Login />
              </Suspense>
            }
          />
          <Route
            path="/map"
            element={
              <Suspense fallback={<LoginFallback />}>
                <MapView />
              </Suspense>
            }
          />
          <Route
            path="/legal"
            element={
              <Suspense fallback={<LoginFallback />}>
                <LegalPage />
              </Suspense>
            }
          />
          <Route
            path="/legal/:section"
            element={
              <Suspense fallback={<LoginFallback />}>
                <LegalPage />
              </Suspense>
            }
          />
          <Route path="/profile" element={<ProfileView />} />
          {/* Main Application Shell */}
          <Route element={<AppShell />}>
            <Route path="/explore" element={<ExploreView />} />
            <Route path="/saved" element={<SavedView />} />
            <Route path="/compare" element={<CompareView />} />
            <Route path="/property/:id" element={<PropertyDetailView />} />
          </Route>

          <Route path="*" element={<LandingPage />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}
