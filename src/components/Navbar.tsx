import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Menu, X } from 'lucide-react'
import Logo from './Logo'

const LINKS = [
  { label: 'Explore Stays', href: '#explore-stays' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Compare Stays', href: '#compare' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Announcement hairline */}
      <div className="hidden bg-pine-950 text-ivory-100 sm:block">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-center gap-2 px-6 text-[10px] font-bold uppercase tracking-[0.22em]">
          <span className="inline-block size-1.5 rounded-full bg-terra-400" />
          <span className="text-ivory-100/85">Admissions 2026–27 open — 340+ verified beds within 2 km of MRU</span>
          <span className="text-ivory-100/35">·</span>
          <a href="#explore-stays" className="text-terra-400 transition-colors hover:text-terra-100">Explore now</a>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`border-b transition-all duration-300 ${
          scrolled || open
            ? 'border-pine-900/10 bg-ivory-100/90 shadow-[0_8px_30px_-18px_rgba(18,43,32,0.45)] backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:h-[4.5rem]">
          <Logo variant="dark" markSize={34} />

          {/* Desktop links */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Section navigation">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-[13px] font-bold tracking-wide text-pine-800 transition-colors hover:text-pine-950"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-terra-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/login"
              className="hidden rounded-full px-4 py-2 text-[13px] font-bold text-pine-800 transition-colors hover:bg-pine-100 hover:text-pine-950 sm:block"
            >
              Log In
            </Link>
            <a
              href="#explore-stays"
              className="group inline-flex items-center gap-1.5 rounded-full bg-pine-800 py-2 pl-4 pr-3 text-[12px] font-extrabold uppercase tracking-[0.08em] text-ivory-50 transition-all hover:bg-pine-700"
            >
              Find My Stay
              <ArrowRight size={14} strokeWidth={2.5} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>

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
        {open && (
          <div className="border-t border-pine-900/10 bg-ivory-100/97 backdrop-blur-xl md:hidden">
            <div className="space-y-1 px-5 pb-6 pt-3">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] font-extrabold text-pine-900 transition-colors hover:bg-pine-100"
                >
                  {l.label}
                  <ArrowRight size={16} className="text-terra-500" />
                </a>
              ))}
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center justify-center rounded-xl border border-pine-800/25 py-3.5 text-[14px] font-extrabold uppercase tracking-[0.1em] text-pine-900"
              >
                Log In
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
