import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Ban,
  Database,
  FileText,
  Handshake,
  Lock,
  Scale,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react'
import Logo from './Logo'

type PolicyTab = 'terms' | 'privacy' | 'restrictions'

const POLICY_CONTENT: Record<
  PolicyTab,
  {
    title: string
    subtitle: string
    cards: Array<{
      icon: typeof ShieldCheck
      heading: string
      body: string
    }>
  }
> = {
  terms: {
    title: 'Terms & Platform Relations',
    subtitle: 'Clear boundaries between students, property owners, and PGStay.',
    cards: [
      {
        icon: Handshake,
        heading: 'Independent Discovery Role',
        body: 'PGStay operates solely as a verified discovery and enquiry directory. We do not own, lease, manage, or sublet any listed hostel, PG, or co-living property.',
      },
      {
        icon: Scale,
        heading: 'Direct Owner Agreements',
        body: 'All rental agreements, security deposits, notice periods, and house rules are signed directly between the student and the property owner with zero brokerage fees.',
      },
      {
        icon: FileText,
        heading: 'Listing Accuracy & Availability',
        body: 'Properties undergo periodic campus verification, but final room availability, tariff updates, and meal schedules must be confirmed directly with the property manager.',
      },
    ],
  },
  privacy: {
    title: 'User Data & Privacy',
    subtitle: 'How we protect your student identity and stay preferences.',
    cards: [
      {
        icon: Database,
        heading: 'Minimal Data Collection',
        body: 'We collect only essential profile details—your name, student email, preferred budget, and saved shortlists—strictly to personalize your search and visit enquiries.',
      },
      {
        icon: Lock,
        heading: 'Zero Broker or Ad Sharing',
        body: 'Your contact details and activity are never sold, rented, or disclosed to unauthorized brokers, telemarketers, or third-party advertising networks.',
      },
      {
        icon: UserCheck,
        heading: 'Full User Control',
        body: 'You can inspect, edit, or reset your stored profile and preference data at any time directly from your Profile & Settings dashboard.',
      },
    ],
  },
  restrictions: {
    title: 'Platform Restrictions & Safety',
    subtitle: 'Community standards that keep the directory trustworthy and secure.',
    cards: [
      {
        icon: Ban,
        heading: 'Zero Spam & Scraping',
        body: 'Automated data scraping, fake reviews, broker impersonation, and unsolicited commercial messaging are strictly prohibited and result in permanent access revocation.',
      },
      {
        icon: ShieldAlert,
        heading: 'Student ID & Check-In',
        body: 'Properties may require valid university or government ID at physical check-in. Report any misleading pricing or safety concern immediately via Support.',
      },
      {
        icon: ShieldCheck,
        heading: 'Liability Boundary',
        body: 'PGStay is not a party to tenancy contracts and is not liable for off-platform payments, personal disputes, or property-level incidents.',
      },
    ],
  },
}

export default function Footer() {
  const [policyModal, setPolicyModal] = useState<PolicyTab | null>(null)

  const activePolicy = policyModal ? POLICY_CONTENT[policyModal] : null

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
                Legal & Trust
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/80">
                <li>
                  <button
                    type="button"
                    onClick={() => setPolicyModal('terms')}
                    className="inline-flex items-center gap-1 text-left transition-colors hover:text-white"
                  >
                    <span>Terms & Conditions</span>
                    <ArrowUpRight size={13} className="opacity-60" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPolicyModal('privacy')}
                    className="inline-flex items-center gap-1 text-left transition-colors hover:text-white"
                  >
                    <span>Privacy & Data Policy</span>
                    <ArrowUpRight size={13} className="opacity-60" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPolicyModal('restrictions')}
                    className="inline-flex items-center gap-1 text-left transition-colors hover:text-white"
                  >
                    <span>Safety & Restrictions</span>
                    <ArrowUpRight size={13} className="opacity-60" />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Hairline */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-[12px] text-white/55 sm:flex-row sm:items-center">
          <p>© 2026 PGStay (YAHIN) · Hyderabad, Telangana. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setPolicyModal('terms')}
              className="transition-colors hover:text-white"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => setPolicyModal('privacy')}
              className="transition-colors hover:text-white"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => setPolicyModal('restrictions')}
              className="transition-colors hover:text-white"
            >
              Restrictions
            </button>
          </div>
        </div>
      </div>

      {/* Artistic Legal & Trust Charter Modal */}
      <AnimatePresence>
        {policyModal && activePolicy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPolicyModal(null)}
              className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[2rem] border border-[#DCE5DD] bg-[#F7F7F3] text-[#1C2E24] shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-start justify-between border-b border-[#E5EAE6] bg-white px-6 py-5 sm:px-8">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E1EAE2] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#223D2F]">
                    <ShieldCheck size={13} />
                    <span>Trust Charter</span>
                  </div>
                  <h2 className="mt-2.5 text-xl font-extrabold text-[#1C2E24]">
                    {activePolicy.title}
                  </h2>
                  <p className="mt-0.5 text-[13px] text-[#5C6A62]">
                    {activePolicy.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setPolicyModal(null)}
                  aria-label="Close legal charter"
                  className="flex size-9 items-center justify-center rounded-full bg-[#F2F5F2] text-[#4F5D55] transition-colors hover:bg-[#E1EAE2] hover:text-[#1C2E24]"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Tab Switcher */}
              <div className="flex gap-2 border-b border-[#E5EAE6] bg-[#FAFBF9] px-6 py-3 sm:px-8">
                {(
                  [
                    { id: 'terms', label: 'Terms & Relations' },
                    { id: 'privacy', label: 'User Data & Privacy' },
                    { id: 'restrictions', label: 'Safety & Restrictions' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPolicyModal(tab.id)}
                    className={`rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors ${
                      policyModal === tab.id
                        ? 'bg-[#223D2F] text-white'
                        : 'text-[#4F5D55] hover:bg-[#E8EFE9]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Structured Visual Cards (No text dump) */}
              <div className="grid grid-cols-1 gap-3.5 p-6 sm:p-8">
                {activePolicy.cards.map(({ icon: Icon, heading, body }) => (
                  <div
                    key={heading}
                    className="flex items-start gap-4 rounded-2xl border border-[#E5EAE6] bg-white p-4 shadow-xs"
                  >
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E1EAE2] text-[#223D2F]">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="text-[14.5px] font-extrabold text-[#1C2E24]">
                        {heading}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#5C6A62]">
                        {body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Action */}
              <div className="flex items-center justify-between border-t border-[#E5EAE6] bg-white px-6 py-4 sm:px-8">
                <p className="text-[12px] text-[#5C6A62]">
                  Effective 2026 · PGStay Student Directory
                </p>
                <button
                  type="button"
                  onClick={() => setPolicyModal(null)}
                  className="rounded-full bg-[#223D2F] px-5 py-2 text-[12.5px] font-bold text-white transition-colors hover:bg-[#192F24]"
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  )
}
