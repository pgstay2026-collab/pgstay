import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Rocket } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section className="bg-[#F7F7F3] px-4 pb-16 pt-4 sm:px-6 lg:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#1E3529] shadow-[0_24px_60px_-20px_rgba(18,43,32,0.4)]"
      >
        {/* Right-side architectural courtyard image + smooth blend */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 md:inset-y-0 md:left-auto md:right-0 md:w-[58%]"
        >
          <img
            src="/images/cta-residence.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-25 md:opacity-95"
          />

          {/* Left & mobile gradient blending image seamlessly into #1E3529 */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1E3529] via-[#1E3529]/85 to-[#1E3529]/40 md:via-[#1E3529]/75 md:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1E3529]/80 to-transparent" />

          {/* Top-right handwritten-style accent */}
          <div className="absolute right-8 top-6 hidden -rotate-3 text-right font-sans text-[15px] font-bold italic leading-snug tracking-tight text-white/90 drop-shadow-sm md:block lg:right-10 lg:top-7 lg:text-[17px]">
            <p>Stay Closer.</p>
            <p>Dream Bigger.</p>
          </div>
        </div>

        {/* Left Content */}
        <div className="relative z-20 max-w-xl p-8 sm:p-12 lg:p-14">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#E8F0EA]">
            <Rocket size={14} className="text-[#E8F0EA]" />
            <span>Ready to find your stay?</span>
          </div>

          {/* Headline */}
          <h2 className="mt-5 font-sans text-[2.2rem] font-extrabold leading-[1.1] tracking-[-0.025em] text-white sm:text-[2.85rem] lg:text-[3.1rem]">
            Your Next Home
            <br />
            is Just a{' '}
            <span className="relative inline-block italic text-[#A8C3B0]">
              Click Away
              <svg
                aria-hidden="true"
                viewBox="0 0 260 18"
                fill="none"
                className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 13C76 4 176 4 256 11"
                  stroke="#A8C3B0"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          {/* Subtitle */}
          <p className="mt-4 text-[15.5px] leading-relaxed text-white/80">
            Explore hostels and PGs near you on PGStay today.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to="/explore"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-bold text-[#1C2E24] shadow-sm transition-all hover:bg-[#E8F0EA]"
            >
              <span>Start Exploring</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-full border border-white/35 px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Learn More
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
