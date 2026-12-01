import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#172B21] text-white">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#254435]/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-[#223D2F]/60 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-6 lg:pt-16">
        {/* Top Artistic Grid */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 lg:grid-cols-[1.3fr_1fr]">
          {/* Brand & Manifesto */}
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <Logo variant="light" markSize={34} />
            </div>

            <p className="mt-5 font-sans text-2xl font-extrabold italic tracking-tight text-[#D7E6DC]">
              Stay Closer. Dream Bigger.
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-white/70">
              Verified student hostels, PGs, and co-living spaces around MRU
              Hyderabad — built for clarity, zero brokerage, and direct owner
              connections.
            </p>

            {/* Minimal Trust Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {['Zero Brokerage', 'Verified Listings', 'Student-First Privacy'].map(
                (badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11.5px] font-semibold text-[#C5D8CB]"
                  >
                    {badge}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Clean 3-Column Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#9BB7A5]">
                Discover
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/80">
                <li>
                  <Link to="/explore" className="transition-colors hover:text-white">
                    Explore 50+ Stays
                  </Link>
                </li>
                <li>
                  <Link to="/map" className="transition-colors hover:text-white">
                    Interactive Map
                  </Link>
                </li>
                <li>
                  <Link to="/compare" className="transition-colors hover:text-white">
                    Compare Stays
                  </Link>
                </li>
                <li>
                  <Link to="/profile" className="transition-colors hover:text-white">
                    Student Profile
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#9BB7A5]">
                Campus Zones
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/80">
                {['Maisammaguda', 'Dulapally', 'Kompally', 'MRU Gate'].map(
                  (zone) => (
                    <li key={zone}>
                      <Link
                        to={`/explore?q=${encodeURIComponent(zone)}`}
                        className="transition-colors hover:text-white"
                      >
                        {zone}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#9BB7A5]">
                Legal &amp; Trust
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/80">
                <li>
                  <Link
                    to="/legal/terms"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>Terms &amp; Conditions</span>
                    <ArrowUpRight size={13} className="opacity-60" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/legal/privacy"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>Privacy &amp; Data Policy</span>
                    <ArrowUpRight size={13} className="opacity-60" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/legal/restrictions"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span>Safety &amp; Restrictions</span>
                    <ArrowUpRight size={13} className="opacity-60" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Hairline */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-[12px] text-white/55 sm:flex-row sm:items-center">
          <p>© 2026 PGStay (YAHIN) · Hyderabad, Telangana. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/legal/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
            <Link to="/legal/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link to="/legal/restrictions" className="transition-colors hover:text-white">
              Restrictions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
