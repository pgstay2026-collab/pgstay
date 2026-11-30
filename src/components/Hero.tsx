import { useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Search,
  ShieldCheck,
  Star,
  Zap,
} from 'lucide-react'

const LOCATIONS = [
  'Hyderabad',
  'Maisammaguda',
  'Dulapally',
  'Kompally',
  'Secunderabad',
]

const TRUST_ITEMS = [
  { icon: ShieldCheck, label: 'Trusted by', sublabel: 'Students' },
  { icon: MapPin, label: 'Nearby Options', sublabel: null },
  { icon: Star, label: 'Real Reviews', sublabel: null },
  { icon: Zap, label: 'Instant Enquiry', sublabel: null },
]

export default function Hero() {
  const navigate = useNavigate()
  const sectionRef = useRef<HTMLElement>(null)
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('Hyderabad')

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [0, 36])
  const blobParallaxY = useTransform(scrollYProgress, [0, 1], [0, -24])

  const handleSearch = (e: FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    if (location) params.set('city', location)
    const qs = params.toString()
    navigate(qs ? `/explore?${qs}` : '/explore')
  }

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative bg-[#F7F7F3] pt-24 sm:pt-32 lg:pt-36"
    >
      {/* Top-right soft sage organic circles contained within Hero */}
      <motion.div
        style={{ y: blobParallaxY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 right-[8%] h-[320px] w-[320px] rounded-full bg-[#DCE6DF]/55 sm:h-[420px] sm:w-[420px]" />
        <div className="absolute top-14 -right-24 h-[380px] w-[380px] rounded-full bg-[#E4ECE6]/70 sm:h-[520px] sm:w-[520px]" />
      </motion.div>

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 pb-10 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-4 lg:pb-12">
        {/* ————— LEFT COLUMN ————— */}
        <div className="relative z-20 max-w-xl pt-4 lg:pt-2">
          {/* Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#E1EAE2] px-4 py-1.5 text-[12.5px] font-semibold text-[#233B2E]"
          >
            <MapPin size={14} strokeWidth={2.2} className="text-[#233B2E]" />
            <span>Find • Compare • Stay</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-5 font-sans text-[2.25rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#1C2E24] sm:mt-6 sm:text-[3.75rem] lg:text-[4.45rem]"
          >
            Your Perfect
            <br />
            PG{' '}
            <span className="relative inline-block italic text-[#1C2E24]">
              Awaits
              <svg
                aria-hidden="true"
                viewBox="0 0 260 22"
                fill="none"
                className="pointer-events-none absolute -bottom-2.5 left-0 w-full h-4"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 16C74 4 178 3 256 12"
                  stroke="#2B4C3B"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-6 max-w-[465px] text-[15.5px] leading-[1.6] text-[#4F5D55] sm:text-[17px]"
          >
            Discover the best hostels and PG accommodations near your college.
            Live comfortably, stay connected.
          </motion.p>

          {/* Search Pill Bar */}
          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-9 flex w-full max-w-[590px] flex-col gap-2 rounded-3xl border border-[#E5EAE6] bg-white p-2 shadow-[0_18px_45px_-12px_rgba(20,40,30,0.12)] sm:flex-row sm:items-center sm:gap-0 sm:rounded-full"
          >
            {/* Search input */}
            <div className="flex flex-1 items-center gap-3 px-4 py-2 sm:py-1.5">
              <Search
                size={18}
                strokeWidth={2}
                className="shrink-0 text-[#233B2E]"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search near your college or locality..."
                aria-label="Search near your college or locality"
                className="w-full bg-transparent text-[14px] font-medium text-[#1C2E24] placeholder:text-[#7D8982] focus:outline-none"
              />
            </div>

            {/* Divider */}
            <div className="hidden h-7 w-px shrink-0 bg-[#E5EAE6] sm:block" />

            {/* Location selector */}
            <div className="relative flex items-center gap-2 border-t border-[#EFF2EF] px-4 py-2 sm:border-t-0 sm:py-1.5">
              <MapPin
                size={17}
                strokeWidth={2}
                className="shrink-0 text-[#233B2E]"
              />
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                aria-label="Select city or locality"
                className="appearance-none bg-transparent pr-5 text-[14px] font-semibold text-[#1C2E24] focus:outline-none cursor-pointer"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={15}
                strokeWidth={2.2}
                className="pointer-events-none absolute right-3.5 text-[#5A6860]"
              />
            </div>

            {/* Search button */}
            <button
              type="submit"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#223D2F] px-6 py-3 text-[14px] font-bold text-white transition-all hover:bg-[#192F24]"
            >
              <span>Search</span>
              <ArrowRight
                size={16}
                strokeWidth={2.2}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </button>
          </motion.form>
        </div>

        {/* ————— RIGHT COLUMN : ARCHITECTURAL IMAGE ————— */}
        <motion.div
          style={{ y: imageParallaxY }}
          initial={{ opacity: 0, scale: 0.97, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="relative z-10 mx-auto w-full max-w-xl lg:max-w-none"
        >
          <div className="relative overflow-hidden rounded-[2rem]">
            <img
              src="/images/hero-building.jpg"
              alt="Modern student PG and hostel residence"
              className="aspect-[4/3] w-full object-cover"
            />
            {/* Smooth edge fades so building blends cleanly into #F7F7F3 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#F7F7F3] via-[#F7F7F3]/75 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#F7F7F3] via-[#F7F7F3]/40 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F7F7F3] via-[#F7F7F3]/75 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#F7F7F3] via-[#F7F7F3]/60 to-transparent"
            />
          </div>
        </motion.div>
      </div>

      {/* ————— BOTTOM TRUST STRIP ————— */}
      <div className="relative z-20 mx-auto max-w-5xl px-5 pb-14 pt-4 sm:px-6 lg:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.35 }}
          className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4"
        >
          {TRUST_ITEMS.map(({ icon: Icon, label, sublabel }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-3 text-[#1C2E24]"
            >
              <Icon size={22} strokeWidth={1.75} className="shrink-0 text-[#223D2F]" />
              <div className="text-[13px] font-semibold leading-tight text-[#23332A]">
                <p>{label}</p>
                {sublabel && <p>{sublabel}</p>}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Gentle curved bottom transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 56"
          fill="none"
          preserveAspectRatio="none"
          className="h-7 w-full sm:h-10"
        >
          <path
            d="M0 36C360 -4 1080 -4 1440 36V56H0V36Z"
            fill="#F7F7F3"
          />
        </svg>
      </div>
    </section>
  )
}
