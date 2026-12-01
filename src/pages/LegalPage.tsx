import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Ban,
  FileText,
  Lock,
  ShieldCheck,
} from 'lucide-react'
import Logo from '../components/Logo'

type LegalSectionId = 'terms' | 'privacy' | 'restrictions'

interface LegalClause {
  id: string
  number: string
  title: string
  summary: string
  points: string[]
}

interface LegalDocument {
  id: LegalSectionId
  label: string
  badge: string
  title: string
  subtitle: string
  updated: string
  icon: typeof FileText
  clauses: LegalClause[]
}

const LEGAL_DOCS: Record<LegalSectionId, LegalDocument> = {
  terms: {
    id: 'terms',
    label: 'Terms & Conditions',
    badge: 'Platform Relations & Terms',
    title: 'Terms & Conditions',
    subtitle:
      'Clear, transparent rules defining how students, property owners, and PGStay interact—with zero brokerage and zero hidden middlemen.',
    updated: 'Effective December 2026',
    icon: FileText,
    clauses: [
      {
        id: 'platform-role',
        number: '01',
        title: 'Independent Discovery Platform Role',
        summary:
          'PGStay (YAHIN) operates strictly as a verified student accommodation discovery and enquiry directory.',
        points: [
          'We do not own, lease, sublet, or physically manage any hostel, PG, or co-living property listed on the platform.',
          'Our role is to surface accurate proximity, amenities, pricing tiers, and direct caretaker contact for verified student residences.',
        ],
      },
      {
        id: 'zero-brokerage',
        number: '02',
        title: 'Zero Brokerage & Direct Owner Agreements',
        summary:
          'Students never pay brokerage, listing commissions, or platform booking fees to PGStay.',
        points: [
          'All rental agreements, security deposits, notice periods, and house rules are executed directly between the student and the property owner or authorized caretaker.',
          'Always obtain a written receipt or digital agreement before transferring any advance or security deposit.',
        ],
      },
      {
        id: 'listing-accuracy',
        number: '03',
        title: 'Verification & Tariff Accuracy',
        summary:
          'Listed properties undergo periodic campus checks, while real-time bed availability remains subject to owner confirmation.',
        points: [
          'Monthly tariffs, meal schedules, and room-tier availability may change at the start of each academic semester.',
          'Students are encouraged to confirm current room availability and inclusions directly with the caretaker during a visit.',
        ],
      },
      {
        id: 'user-accounts',
        number: '04',
        title: 'Student Accounts & Registration',
        summary:
          'Access to caretaker phone numbers, Google Maps directions, full listings, and side-by-side comparisons requires a verified student account.',
        points: [
          'You agree to provide accurate name, phone number, age, and email details during registration and OTP verification.',
          'Accounts created with false information or used for automated harvesting may be suspended without prior notice.',
        ],
      },
      {
        id: 'liability',
        number: '05',
        title: 'Limitation of Liability',
        summary:
          'PGStay is not a party to private tenancy contracts between students and property operators.',
        points: [
          'PGStay is not liable for off-platform financial transactions, personal property loss, or landlord-tenant disputes.',
          'If a listed property violates safety or pricing standards, report it to our team so we can investigate and delist it if necessary.',
        ],
      },
    ],
  },
  privacy: {
    id: 'privacy',
    label: 'Privacy & Data Policy',
    badge: 'User Data Protection',
    title: 'Privacy & Data Policy',
    subtitle:
      'We collect only what is needed to help you find a safe stay near campus—and we never sell your contact details to brokers or advertisers.',
    updated: 'Effective December 2026',
    icon: Lock,
    clauses: [
      {
        id: 'data-collected',
        number: '01',
        title: 'Information We Collect',
        summary:
          'We practice strict data minimization and only ask for details required to personalize your housing search.',
        points: [
          'Account details: Full name, phone number, age, registered email address, and university/campus affiliation.',
          'Search & preference data: Saved properties, comparison shortlists, budget range, sharing preference, and food preference.',
        ],
      },
      {
        id: 'location-usage',
        number: '02',
        title: 'How Your Location Is Used',
        summary:
          'Geolocation is used exclusively to calculate nearby hostel distances and generate Google Maps directions.',
        points: [
          'Your coordinates are processed locally to sort nearby accommodations quickly without lag.',
          'We do not track continuous background location or share your live coordinates with third-party advertisers.',
        ],
      },
      {
        id: 'no-resale',
        number: '03',
        title: 'Zero Broker or Ad-Network Sharing',
        summary:
          'Your phone number and email are never sold, rented, or leaked to unauthorized brokers or telemarketers.',
        points: [
          'When you submit a property enquiry or request a callback, your contact details are shared only with that specific property’s verified caretaker.',
          'We do not run third-party behavioral ad trackers across your student profile.',
        ],
      },
      {
        id: 'security-storage',
        number: '04',
        title: 'Data Security & Retention',
        summary:
          'Authentication tokens, enquiries, and direction requests are protected with strict access controls and HTTPS transport.',
        points: [
          'Sensitive property contact details and directions remain locked behind authenticated session checks.',
          'We retain your profile only while your account is active or as required to support your saved enquiries.',
        ],
      },
      {
        id: 'user-rights',
        number: '05',
        title: 'Your Control & Data Deletion',
        summary:
          'You remain in full control of your personal information at all times.',
        points: [
          'Edit your name, email, college, location, or stay preferences anytime from your Profile dashboard.',
          'Signing out clears active local session data; you can also reset defaults or request full account deletion via Support.',
        ],
      },
    ],
  },
  restrictions: {
    id: 'restrictions',
    label: 'Safety & Restrictions',
    badge: 'Community & Security Standards',
    title: 'Safety & Platform Restrictions',
    subtitle:
      'Rules that protect students from broker spam, fake listings, and automated scraping while keeping the directory trustworthy.',
    updated: 'Effective December 2026',
    icon: Ban,
    clauses: [
      {
        id: 'anti-scraping',
        number: '01',
        title: 'Prohibition on Scraping & Contact Harvesting',
        summary:
          'Automated data extraction and bulk collection of caretaker phone numbers are strictly prohibited.',
        points: [
          'Bots, crawlers, or scripts attempting to scrape property tariffs, photos, or caretaker contacts will be rate-limited and permanently blocked.',
          'Account credentials may not be shared or used for commercial lead generation.',
        ],
      },
      {
        id: 'no-broker-spam',
        number: '02',
        title: 'Zero Broker Impersonation & Spam',
        summary:
          'PGStay is a direct-to-student, zero-brokerage directory.',
        points: [
          'Third-party brokers or agents posing as direct hostel owners or soliciting commission fees are banned from the platform.',
          'Unsolicited commercial messages or repetitive spam enquiries are automatically flagged.',
        ],
      },
      {
        id: 'checkin-safety',
        number: '03',
        title: 'Physical Inspection & Student ID Check-In',
        summary:
          'Always verify the physical room and caretaker credentials before finalizing your stay.',
        points: [
          'Verified hostels and PGs require a valid university ID or government-issued ID at physical check-in.',
          'Never transfer booking deposits blindly over chat without inspecting the room or confirming the caretaker in person.',
        ],
      },
      {
        id: 'reporting',
        number: '04',
        title: 'Reporting Misleading Listings',
        summary:
          'Help keep MRU student housing accurate and safe for everyone.',
        points: [
          'Report any listing that quotes inflated walk-in rent, displays outdated photos, or demands brokerage fees.',
          'Verified reports trigger immediate review and temporary suspension of the listing until corrected.',
        ],
      },
    ],
  },
}

const SECTION_ORDER: LegalSectionId[] = ['terms', 'privacy', 'restrictions']

export default function LegalPage() {
  const { section } = useParams<{ section?: string }>()
  const navigate = useNavigate()

  const activeId: LegalSectionId =
    section === 'privacy' || section === 'restrictions' || section === 'terms'
      ? section
      : 'terms'

  const doc = LEGAL_DOCS[activeId]
  const DocIcon = doc.icon

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [activeId])

  const scrollToClause = (clauseId: string) => {
    const el = document.getElementById(clauseId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F7F3] text-[#1C2E24] selection:bg-[#E1EAE2] selection:text-[#223D2F]">
      {/* Clean Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E5EAE6] bg-[#F7F7F3]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Logo variant="dark" markSize={32} />

          <div className="flex items-center gap-2.5">
            <Link
              to="/"
              className="group inline-flex items-center gap-1.5 rounded-full border border-[#DCE5DD] bg-white px-4 py-2 text-[12.5px] font-bold text-[#1C2E24] transition-colors hover:bg-[#EEF3EE]"
            >
              <ArrowLeft
                size={14}
                className="transition-transform duration-200 group-hover:-translate-x-0.5"
              />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/explore"
              className="hidden items-center gap-1.5 rounded-full bg-[#223D2F] px-4 py-2 text-[12.5px] font-bold text-white transition-colors hover:bg-[#192F24] sm:inline-flex"
            >
              <span>Explore Stays</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </header>

      {/* Open Editorial Header Band */}
      <section className="border-b border-[#E3E7E2] bg-[#FBFBF8] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E1EAE2] px-3.5 py-1.5 text-[12px] font-bold text-[#223D2F]">
              <DocIcon size={14} />
              <span>{doc.badge}</span>
            </div>

            <h1 className="mt-5 font-sans text-[2.1rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#1C2E24] sm:text-[3rem]">
              {doc.title}
            </h1>

            <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-[#4F5D55] sm:text-[16.5px]">
              {doc.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              {/* Section Switcher Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                {SECTION_ORDER.map((id) => {
                  const isActive = id === activeId
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => navigate(`/legal/${id}`)}
                      className={`rounded-full px-4 py-2 text-[13px] font-bold transition-all active:scale-[0.98] ${
                        isActive
                          ? 'bg-[#223D2F] text-white shadow-xs'
                          : 'border border-[#DCE5DD] bg-white text-[#4F5D55] hover:border-[#223D2F]/35 hover:text-[#1C2E24]'
                      }`}
                    >
                      {LEGAL_DOCS[id].label}
                    </button>
                  )
                })}
              </div>

              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#6C7A72]">
                <ShieldCheck size={14} className="text-[#223D2F]" />
                {doc.updated}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Full-Screen Two-Column Reading Layout (Open prose, no boxed cards) */}
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[240px_1fr] lg:py-16">
        {/* Sticky Table of Contents */}
        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-6">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#78867E]">
                On This Page
              </p>
              <nav className="mt-4 space-y-2.5" aria-label="Legal clauses">
                {doc.clauses.map((clause) => (
                  <button
                    key={clause.id}
                    type="button"
                    onClick={() => scrollToClause(clause.id)}
                    className="flex w-full items-start gap-2.5 text-left text-[13px] font-semibold text-[#4F5D55] transition-colors hover:text-[#223D2F]"
                  >
                    <span className="text-[11px] font-extrabold text-[#8B9890]">
                      {clause.number}
                    </span>
                    <span className="leading-snug">{clause.title}</span>
                  </button>
                ))}
              </nav>
            </div>

            <div className="border-t border-[#E3E7E2] pt-5">
              <p className="text-[12px] font-bold text-[#1C2E24]">
                Need clarification?
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-[#5C6A62]">
                Reach our student support team anytime from your Profile page.
              </p>
              <Link
                to="/login"
                className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-bold text-[#223D2F] hover:underline"
              >
                <span>Student Sign In</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </aside>

        {/* Open Editorial Clauses */}
        <article className="max-w-3xl divide-y divide-[#E3E7E2]">
          {doc.clauses.map((clause, index) => (
            <section
              key={clause.id}
              id={clause.id}
              className={`scroll-mt-28 ${index === 0 ? 'pb-10' : 'py-10'}`}
            >
              <div className="flex items-baseline gap-3">
                <span className="text-xs font-extrabold tracking-widest text-[#C4713B]">
                  {clause.number}
                </span>
                <h2 className="text-xl font-extrabold tracking-tight text-[#1C2E24] sm:text-2xl">
                  {clause.title}
                </h2>
              </div>

              <p className="mt-3 border-l-2 border-[#223D2F] pl-4 text-[15px] font-semibold leading-relaxed text-[#223D2F]">
                {clause.summary}
              </p>

              <ul className="mt-4 space-y-2.5 pl-4">
                {clause.points.map((point) => (
                  <li
                    key={point}
                    className="relative pl-4 text-[14.5px] leading-relaxed text-[#4F5D55] before:absolute before:left-0 before:top-2.5 before:size-1.5 before:rounded-full before:bg-[#8B9890]"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </article>
      </main>

      {/* Minimal Bottom Strip */}
      <footer className="border-t border-[#E3E7E2] bg-[#FBFBF8] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-[12.5px] text-[#5C6A62] sm:flex-row sm:items-center sm:px-8">
          <p>© 2026 PGStay (YAHIN) · Hyderabad, Telangana</p>
          <div className="flex flex-wrap items-center gap-5 font-semibold">
            <Link to="/" className="hover:text-[#1C2E24]">
              Home
            </Link>
            <Link to="/explore" className="hover:text-[#1C2E24]">
              Explore Stays
            </Link>
            <Link to="/map" className="hover:text-[#1C2E24]">
              Map View
            </Link>
            <Link to="/login" className="hover:text-[#1C2E24]">
              Log In
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
