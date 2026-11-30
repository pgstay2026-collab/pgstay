import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  ChevronDown,
  GraduationCap,
  Heart,
  Home,
  MapPin,
  Search,
  SlidersHorizontal,
  Star,
} from 'lucide-react'

const STEPS = [
  {
    icon: MapPin,
    title: '1. Search Nearby',
    description: 'Find hostels & PGs near your college or location.',
  },
  {
    icon: SlidersHorizontal,
    title: '2. Compare Options',
    description: 'Check amenities, ratings and prices.',
  },
  {
    icon: Home,
    title: '3. Book & Stay',
    description: 'Connect with owners and secure your stay.',
  },
]

const FILTER_CHIPS = [
  { label: 'Hostels', active: true },
  { label: 'PGs', active: false },
  { label: 'Food', active: false },
  { label: 'AC', active: false },
  { label: 'More', active: false, hasDropdown: true },
]

export default function HowItWorks() {
  const cardRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-18, -4]), {
    stiffness: 180,
    damping: 20,
  })
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, 2]), {
    stiffness: 180,
    damping: 20,
  })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#F7F7F3] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1.08fr_1fr] lg:gap-14">
        {/* ————— LEFT COLUMN ————— */}
        <div>
          {/* Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#E1EAE2] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#233B2E]"
          >
            <span className="size-2 rounded-full bg-[#223D2F]" />
            <span>How it works</span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="mt-5 font-sans text-[2.2rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#1C2E24] sm:text-[2.85rem] lg:text-[3.1rem]"
          >
            Find Your Perfect
            <br />
            Stay in{' '}
            <span className="relative inline-block italic text-[#325742]">
              3 Simple Steps
              <svg
                aria-hidden="true"
                viewBox="0 0 320 20"
                fill="none"
                className="pointer-events-none absolute -bottom-2 left-0 h-3.5 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 14C96 4 218 4 316 12"
                  stroke="#325742"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-5 max-w-[440px] text-[15.5px] leading-[1.6] text-[#4F5D55]"
          >
            From search to stay, PGStay makes it effortless to find the right
            accommodation near you.
          </motion.p>

          {/* 3 Horizontal Steps */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="relative mt-10 grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-5"
          >
            {/* Subtle connecting lines between icon boxes on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-14 right-14 top-6 hidden h-px bg-[#DCE5DD] sm:block"
            />

            {STEPS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="relative z-10 flex flex-col items-start">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-[#E1EAE2] text-[#223D2F] ring-4 ring-[#F7F7F3]">
                  <Icon size={20} strokeWidth={2} />
                </div>
                <h3 className="mt-4 text-[15px] font-extrabold text-[#1C2E24]">
                  {title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.55] text-[#5C6A62]">
                  {description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ————— RIGHT COLUMN : 3D INTERACTIVE UI PREVIEW CARD ————— */}
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ perspective: 1200 }}
          className="relative mx-auto w-full max-w-[470px]"
        >
          {/* Soft organic sage blob behind the 3D card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-[45%_55%_50%_50%/50%_45%_55%_50%] bg-[#E4ECE6]/75"
          />

          {/* 3 tiny radiating accent strokes top-right */}
          <svg
            aria-hidden="true"
            viewBox="0 0 40 40"
            fill="none"
            className="pointer-events-none absolute -right-4 -top-7 z-20 size-9 text-[#223D2F]"
          >
            <path
              d="M8 28L12 10M18 30L28 16M25 35L37 29"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          {/* 3D Tilted Card */}
          <motion.div
            style={{
              rotateX,
              rotateY,
              rotateZ: 2.5,
              transformStyle: 'preserve-3d',
            }}
            className="relative z-10 rounded-[1.85rem] border border-[#DCE5DD] bg-white p-4 shadow-[18px_32px_64px_-14px_rgba(18,43,32,0.28),-6px_4px_0_#DCE5DD,-10px_8px_0_#CFDAD1]"
          >
            {/* Mini Search Bar */}
            <div className="flex items-center justify-between gap-2 rounded-full border border-[#E5EAE6] bg-[#FAFBF9] px-3.5 py-2 text-[12px]">
              <div className="flex items-center gap-2 text-[#6C7A72]">
                <Search size={14} className="text-[#223D2F]" />
                <span>Search near you...</span>
              </div>
              <div className="flex items-center gap-1.5 border-l border-[#E5EAE6] pl-2.5 font-semibold text-[#1C2E24]">
                <MapPin size={13} className="text-[#223D2F]" />
                <span>Hyderabad</span>
                <ChevronDown size={13} className="text-[#5C6A62]" />
              </div>
            </div>

            {/* Filter Chips */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {FILTER_CHIPS.map((chip) => (
                <span
                  key={chip.label}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11.5px] font-semibold ${
                    chip.active
                      ? 'bg-[#223D2F] text-white'
                      : 'bg-[#F1F4F1] text-[#3B4A41]'
                  }`}
                >
                  <span>{chip.label}</span>
                  {chip.hasDropdown && <ChevronDown size={11} />}
                </span>
              ))}
            </div>

            {/* Preview Photo */}
            <div className="relative mt-3 overflow-hidden rounded-2xl">
              <img
                src="/images/stay-1.jpg"
                alt="Sri Sai Premium Hostel"
                className="aspect-[16/9.5] w-full object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-xs"
              >
                <Heart size={15} />
              </span>
            </div>

            {/* Property Details */}
            <div className="mt-3.5 flex items-start justify-between gap-3 px-1">
              <div>
                <h3 className="text-[15.5px] font-extrabold text-[#1C2E24]">
                  Sri Sai Premium Hostel
                </h3>
                <p className="mt-1 flex items-center gap-1 text-[12px] text-[#4F5D55]">
                  <Star size={13} className="fill-[#EAB308] text-[#EAB308]" />
                  <span className="font-bold text-[#1C2E24]">4.6</span>
                  <span>(1.2k reviews)</span>
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-[12px] text-[#4F5D55]">
                  <MapPin size={13} className="text-[#223D2F]" />
                  <span>1.2 km • Near MRU</span>
                </p>
              </div>
              <div className="text-right">
                <span className="text-[18px] font-extrabold text-[#1C2E24]">
                  ₹7,500
                </span>
                <span className="text-[12px] font-medium text-[#5C6A62]">
                  {' '}
                  /mo
                </span>
              </div>
            </div>

            {/* Amenity Pills */}
            <div className="mt-3 flex items-center gap-1.5 px-1 pb-1">
              {['AC Rooms', 'Wi-Fi', 'Mess'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-[#F1F4F1] px-2.5 py-1 text-[11px] font-semibold text-[#4F5D55]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Floating 3D Parallax Badge */}
            <div
              style={{ transform: 'translateZ(52px)' }}
              className="relative z-20 -mt-3 ml-auto mr-1 inline-flex items-center gap-2.5 rounded-2xl border border-[#DCE5DD] bg-[#EEF3EE] px-4 py-2.5 shadow-[12px_22px_40px_-10px_rgba(18,43,32,0.28)] sm:absolute sm:-bottom-5 sm:-right-6 sm:mt-0"
            >
              <GraduationCap size={20} className="text-[#223D2F]" />
              <div className="text-[12px] font-bold leading-tight text-[#1C2E24]">
                <p>Trusted by</p>
                <p>10K+ Students</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
