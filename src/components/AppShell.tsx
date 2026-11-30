import { useState, useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Compass, Bookmark, Scale, User, Search, ChevronDown, Check, LogIn } from 'lucide-react'
import Logo from './Logo'
import { useUserProfile, getInitials } from '../utils/userProfile'
import { useAuthSession } from '../utils/authSession'
import { useSavedStays } from '../utils/savedStays'
import { useComparedStays } from '../utils/compareStays'
import { BrushstrokeAccent } from './common/BrushstrokeAccent'
import { CommandPalette } from './common/CommandPalette'

const NAV_ITEMS = [
  { label: 'Explore', path: '/explore', icon: Compass },
  { label: 'Saved Stays', path: '/saved', icon: Bookmark },
  { label: 'Compare', path: '/compare', icon: Scale },
]

const CAMPUS_GATES = [
  { id: 'gate-1', name: 'Gate 1 (Main Arch)', note: 'Closest to Engineering & Admin' },
  { id: 'gate-2', name: 'Gate 2 (Tech Block)', note: 'Direct access to CSE & Labs' },
  { id: 'gate-3', name: 'Gate 3 (Hostel/Sports)', note: 'Sports arena & shuttle stop' },
]

export default function AppShell() {
  const location = useLocation()
  const [profile] = useUserProfile()
  const { isAuthenticated, session } = useAuthSession()
  const [savedIds] = useSavedStays()
  const [comparedIds] = useComparedStays()
  const [isCommandOpen, setIsCommandOpen] = useState(false)
  const [selectedGate, setSelectedGate] = useState(CAMPUS_GATES[0])
  const [isGateMenuOpen, setIsGateMenuOpen] = useState(false)

  const displayName = session?.name || profile.name
  const initials = getInitials(displayName)
  const firstName = displayName.trim().split(/\s+/)[0] || 'Profile'

  // Global Cmd+K / Ctrl+K keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsCommandOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="min-h-screen bg-[#F7F7F3] text-[#202722] antialiased selection:bg-[#E8EFE8] selection:text-[#284B3C]">
      {/* Global Quick Discovery Palette */}
      <CommandPalette isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} />

      {/* Subtle organic micro-texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `radial-gradient(#203D32 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      {/* ————— DESKTOP NAVIGATION (~76px tall) ————— */}
      <header className="sticky top-0 z-40 hidden h-[76px] w-full border-b border-[#F0EBE2] bg-[#F7F7F3]/90 backdrop-blur-md lg:block">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-8">
          {/* Left: Brand Wordmark & Location Pill */}
          <div className="flex items-center gap-5">
            <Logo variant="dark" markSize={32} href="/explore" className="transition-opacity hover:opacity-90" />

            {/* Interactive Campus Gate Switcher */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsGateMenuOpen(!isGateMenuOpen)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F0EBE2] bg-white px-3 py-1 text-[11px] font-bold tracking-wider text-[#202722] shadow-[0_1px_3px_rgba(0,0,0,0.03)] uppercase transition hover:border-[#284B3C]/30"
              >
                <span className="size-1.5 rounded-full bg-[#D97757]" />
                <MapPin size={11} className="text-[#284B3C]" strokeWidth={2.5} />
                <span>MRU • {selectedGate.name.split(' ')[0]}</span>
                <ChevronDown size={12} className="text-[#727A73]" />
              </button>

              {isGateMenuOpen && (
                <div className="absolute left-0 top-full mt-2 w-64 rounded-2xl border border-[#F0EBE2] bg-white p-2 shadow-xl z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#727A73]">
                    Select Campus Departure Point
                  </div>
                  {CAMPUS_GATES.map((gate) => (
                    <button
                      key={gate.id}
                      type="button"
                      onClick={() => {
                        setSelectedGate(gate)
                        setIsGateMenuOpen(false)
                      }}
                      className={`flex w-full items-start justify-between rounded-xl px-2.5 py-2 text-left text-xs transition ${
                        selectedGate.id === gate.id
                          ? 'bg-[#E8EFE8] text-[#284B3C] font-bold'
                          : 'text-[#202722] hover:bg-[#F7F7F3]'
                      }`}
                    >
                      <div>
                        <div>{gate.name}</div>
                        <div className="text-[10.5px] text-[#727A73] font-normal">{gate.note}</div>
                      </div>
                      {selectedGate.id === gate.id && (
                        <Check size={14} className="text-[#284B3C] mt-0.5 shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Fast Spotlight Search Trigger */}
            <button
              type="button"
              onClick={() => setIsCommandOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#F0EBE2] bg-white px-3 py-1.5 text-xs text-[#727A73] transition-all hover:border-[#284B3C]/40 hover:text-[#202722] shadow-2xs"
            >
              <Search size={13} className="text-[#284B3C]" />
              <span className="text-[11.5px] font-medium">Quick find stays...</span>
              <kbd className="ml-1 rounded border border-[#F0EBE2] bg-[#F7F7F3] px-1.5 py-0.2 text-[10px] font-bold text-[#727A73]">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Center: Navigation Links with Art-Directed Active States */}
          <nav className="flex items-center gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.path
              const count = item.path === '/saved' ? savedIds.length : item.path === '/compare' ? comparedIds.length : 0

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`group relative flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-all ${
                    isActive
                      ? 'bg-[#E8EFE8] text-[#284B3C]'
                      : 'text-[#727A73] hover:bg-[#F0EBE2]/70 hover:text-[#202722]'
                  }`}
                >
                  <span>{item.label}</span>
                  {count > 0 && (
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                        isActive ? 'bg-[#284B3C] text-white' : 'bg-[#F0EBE2] text-[#202722]'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#284B3C]" />
                  )}
                </NavLink>
              )
            })}
          </nav>

          {/* Right: Profile Token when signed in, or Log In CTA when signed out */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <NavLink
                to="/profile"
                className={`group flex items-center gap-2.5 rounded-full border py-1.5 pl-2 pr-3.5 transition-all shadow-[0_1px_4px_rgba(0,0,0,0.03)] ${
                  location.pathname === '/profile'
                    ? 'border-[#284B3C] bg-[#E8EFE8] text-[#284B3C]'
                    : 'border-[#F0EBE2] bg-white text-[#202722] hover:border-[#284B3C]/40'
                }`}
              >
                <div
                  className="flex size-7 items-center justify-center rounded-full text-[11px] font-bold text-white shadow-xs"
                  style={{ backgroundColor: profile.avatarColor || '#284B3C' }}
                >
                  {initials}
                </div>
                <span className="text-xs font-bold">{firstName}</span>
              </NavLink>
            ) : (
              <Link
                to={`/login?redirect=${encodeURIComponent(location.pathname)}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#223D2F] px-4 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-[#192F24]"
              >
                <LogIn size={13} />
                <span>Log In</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* ————— MOBILE TOP NAVIGATION ————— */}
      <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-[#F0EBE2] bg-[#F7F7F3]/95 px-5 backdrop-blur-md lg:hidden">
        <Logo variant="dark" markSize={28} href="/explore" />

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsCommandOpen(true)}
            aria-label="Quick search"
            className="flex size-8 items-center justify-center rounded-full border border-[#F0EBE2] bg-white text-[#284B3C] shadow-2xs"
          >
            <Search size={14} />
          </button>

          <div className="inline-flex items-center gap-1 rounded-full border border-[#F0EBE2] bg-white px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#202722] uppercase shadow-xs">
            <span className="size-1 rounded-full bg-[#D97757]" />
            <span>MRU</span>
          </div>

          {isAuthenticated ? (
            <NavLink
              to="/profile"
              className="flex size-8 items-center justify-center rounded-full text-[11px] font-bold text-white shadow-xs"
              style={{ backgroundColor: profile.avatarColor || '#284B3C' }}
            >
              {initials}
            </NavLink>
          ) : (
            <Link
              to={`/login?redirect=${encodeURIComponent(location.pathname)}`}
              className="inline-flex items-center gap-1 rounded-full bg-[#223D2F] px-3 py-1.5 text-[11px] font-bold text-white"
            >
              Log In
            </Link>
          )}
        </div>
      </header>

      {/* ————— MAIN CONTENT CONTAINER ————— */}
      <main className="relative min-h-[calc(100vh-76px)] pb-24 lg:pb-16">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>

      {/* ————— MOBILE FLOATING DOCK BOTTOM NAVIGATION ————— */}
      <div className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 pointer-events-none lg:hidden">
        <nav
          aria-label="Mobile Navigation"
          className="pointer-events-auto flex items-center gap-2 rounded-full border border-[#F0EBE2] bg-white/95 px-4 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-md"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path
            const Icon = item.icon
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-[#284B3C] text-white shadow-xs'
                    : 'text-[#727A73] hover:text-[#202722]'
                }`}
              >
                <Icon size={15} strokeWidth={isActive ? 2.5 : 2} />
                {isActive && <span>{item.label}</span>}
              </NavLink>
            )
          })}

          {isAuthenticated ? (
            <NavLink
              to="/profile"
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
                location.pathname === '/profile'
                  ? 'bg-[#284B3C] text-white shadow-xs'
                  : 'text-[#727A73] hover:text-[#202722]'
              }`}
            >
              <User size={15} strokeWidth={location.pathname === '/profile' ? 2.5 : 2} />
              {location.pathname === '/profile' && <span>Profile</span>}
            </NavLink>
          ) : (
            <Link
              to={`/login?redirect=${encodeURIComponent(location.pathname)}`}
              className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-[#727A73] hover:text-[#202722]"
            >
              <LogIn size={15} />
            </Link>
          )}
        </nav>
      </div>
    </div>
  )
}
