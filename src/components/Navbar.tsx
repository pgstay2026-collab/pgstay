import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import Logo from './Logo'
import { useAuthSession } from '../utils/authSession'
import { useUserProfile, getInitials } from '../utils/userProfile'

const LINKS = [
  { label: 'Explore Stays', to: '/explore', isRoute: true },
  { label: 'How It Works', to: '#how-it-works', isRoute: false },
  { label: 'Compare Stays', to: '#compare', isRoute: false },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [bannerVisible, setBannerVisible] = useState(true)
  const { isAuthenticated, session } = useAuthSession()
  const [profile] = useUserProfile()
  const displayName = session?.name || profile.name
  const initials = getInitials(displayName)
  const firstName = displayName.trim().split(/\s+/)[0] || 'Profile'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Announcement hairline */}
      {bannerVisible && (
        <div className="relative hidden bg-pine-950 text-ivory-100 sm:block">
          <div className="mx-auto flex h-8 max-w-7xl items-center justify-center gap-2 px-10 text-[10px] font-bold uppercase tracking-[0.22em]">
            <span className="inline-block size-1.5 rounded-full bg-terra-400" />
            <span className="text-ivory-100/85">Admissions 2026–27 open — 340+ verified beds within 2 km of MRU</span>
            <span className="text-ivory-100/35">·</span>
            <a href="#explore-stays" className="text-terra-400 transition-colors hover:text-terra-100">Explore now</a>
          </div>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-4 top-1/2 -translate-y-1/2 flex size-6 items-center justify-center rounded-full text-ivory-100/60 transition-colors hover:bg-white/10 hover:text-ivory-100"
          >
            <X size={13} strokeWidth={2.25} />
          </button>
        </div>
      )}

      {/* Main bar */}
      <div
        className={`border-b transition-all duration-300 ${
          scrolled || open
            ? 'border-pine-900/10 bg-ivory-100/90 shadow-[0_8px_30px_-18px_rgba(18,43,32,0.45)] backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:h-[4.5rem]">
          <div className="shrink-0">
            <Logo variant="dark" markSize={34} />
          </div>

          {/* Desktop links */}
          <nav
            className="hidden items-center justify-center gap-5 whitespace-nowrap md:flex lg:gap-8"
            aria-label="Section navigation"
          >
            {LINKS.map((l) =>
              l.isRoute ? (
                <Link
                  key={l.to}
                  to={l.to}
                  className="group relative text-[13px] font-bold tracking-wide text-pine-800 transition-colors hover:text-pine-950"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-terra-500 transition-all duration-300 group-hover:w-full" />
                </Link>
              ) : (
                <a
                  key={l.to}
                  href={l.to}
                  className="group relative text-[13px] font-bold tracking-wide text-pine-800 transition-colors hover:text-pine-950"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-terra-500 transition-all duration-300 group-hover:w-full" />
                </a>
              ),
            )}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {isAuthenticated ? (
              <Link
                to="/profile"
                className="hidden items-center gap-2 rounded-full border border-pine-900/15 bg-white py-1 pl-1.5 pr-3 text-[12.5px] font-bold text-pine-900 transition-colors hover:border-pine-800/40 sm:inline-flex"
              >
                <span className="flex size-6 items-center justify-center rounded-full bg-pine-800 text-[10px] font-bold text-white">
                  {initials}
                </span>
                <span>{firstName}</span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="hidden rounded-full px-4 py-2 text-[13px] font-bold text-pine-800 transition-colors hover:bg-pine-100 hover:text-pine-950 sm:block"
              >
                Log In
              </Link>
            )}
            <Link
              to="/map"
              className="group inline-flex items-center gap-1.5 rounded-full bg-pine-800 py-2 px-3 sm:pl-4 sm:pr-3 text-[11px] sm:text-[12px] font-extrabold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-ivory-50 transition-all hover:bg-pine-700 active:scale-[0.98]"
            >
              <span>Find My Stay</span>
              <ArrowRight size={14} strokeWidth={2.5} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="flex size-10 items-center justify-center rounded-full text-pine-900 transition-colors hover:bg-pine-100 md:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile panel */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-pine-900/10 bg-ivory-100/97 backdrop-blur-xl md:hidden"
            >
              <div className="space-y-1 px-5 pb-6 pt-3">
                {LINKS.map((l) =>
                  l.isRoute ? (
                    <Link
                      key={l.to}
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className="flex min-h-[44px] items-center justify-between rounded-xl px-4 py-3 text-[15px] font-extrabold text-pine-900 transition-colors hover:bg-pine-100 active:scale-[0.99]"
                    >
                      {l.label}
                      <ArrowRight size={16} className="text-terra-500" />
                    </Link>
                  ) : (
                    <a
                      key={l.to}
                      href={l.to}
                      onClick={() => setOpen(false)}
                      className="flex min-h-[44px] items-center justify-between rounded-xl px-4 py-3 text-[15px] font-extrabold text-pine-900 transition-colors hover:bg-pine-100 active:scale-[0.99]"
                    >
                      {l.label}
                      <ArrowRight size={16} className="text-terra-500" />
                    </a>
                  ),
                )}
                {isAuthenticated ? (
                  <Link
                    to="/profile"
                    onClick={() => setOpen(false)}
                    className="mt-2 flex min-h-[44px] items-center justify-center rounded-xl border border-pine-800/25 py-3 text-[14px] font-extrabold uppercase tracking-[0.1em] text-pine-900 active:scale-[0.99]"
                  >
                    My Profile ({firstName})
                  </Link>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="mt-2 flex min-h-[44px] items-center justify-center rounded-xl border border-pine-800/25 py-3 text-[14px] font-extrabold uppercase tracking-[0.1em] text-pine-900 active:scale-[0.99]"
                  >
                    Log In
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
