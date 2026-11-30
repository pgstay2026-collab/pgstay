import { motion } from 'framer-motion'
import { ArrowRight, MapPin, Star, ShieldCheck, IndianRupee, BadgeCheck, Sparkles } from 'lucide-react'
import { BrushstrokeAccent } from './common/BrushstrokeAccent'

const MARQUEE = [
  'MRU International Hostel', 'Vidyut Co-Living', 'Aravalli PG', 'Surajkund Residency',
  'The Study Nest', 'Meera Niwas PG', 'Kiln House Co-Living', 'Aravalli Heights PG',
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#F7F7F3] pt-28 sm:pt-24 lg:pt-28">
      {/* Giant ghost word */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap font-stencil text-[19vw] leading-none text-pine-900/[0.04] lg:text-[15rem]"
      >
        YAHIN
      </div>

      {/* Painterly subtle background wash */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none opacity-40 z-0">
        <BrushstrokeAccent variant="wash" color="sage" className="w-full h-full" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-24 lg:pt-16">
        {/* ————— LEFT ————— */}
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 rounded-full border border-pine-800/15 bg-white py-1.5 pl-2.5 pr-4 shadow-[0_1px_4px_rgba(0,0,0,0.03)]"
          >
            <span className="size-1.5 rounded-full bg-[#D97757]" />
            <MapPin size={13} strokeWidth={2.5} className="text-[#284B3C]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#202722]">
              Hostel & PG for MRU, Hyderabad
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-6 font-stencil text-[2.65rem] leading-[1.05] text-[#202722] sm:text-6xl lg:text-[4.2rem]"
          >
            Find your stay.{' '}
            <span className="relative inline-block text-[#284B3C]">
              Feel at home.
              <BrushstrokeAccent
                variant="underline"
                color="coral"
                className="absolute -bottom-2.5 left-0 w-full h-4"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-6 max-w-md text-[15px] leading-7 text-[#727A73] sm:text-base font-normal"
          >
            YAHIN curates student hostels, PGs, and shared co-living spaces around MRU Hyderabad — zero broker calls, zero WhatsApp chaos, and total clarity on rent, meals, and walk times.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#explore-stays"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#284B3C] py-3.5 pl-7 pr-5 text-[13px] font-extrabold uppercase tracking-[0.1em] text-[#F7F7F3] shadow-[0_14px_35px_-12px_rgba(40,75,60,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#203D32]"
            >
              Explore Stays
              <ArrowRight size={17} strokeWidth={2.5} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#compare"
              className="inline-flex items-center gap-2 rounded-full border border-[#284B3C]/25 bg-white px-6 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.1em] text-[#202722] transition-all hover:border-[#284B3C] hover:bg-[#284B3C] hover:text-[#F7F7F3]"
            >
              Compare Stays
            </a>
          </motion.div>

          {/* Proof strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 pt-6 border-t border-[#F0EBE2]"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex -space-x-2">
                {['AR', 'SK', 'PM', 'NI'].map((i, idx) => (
                  <span key={idx} className="flex size-7 items-center justify-center rounded-full border-2 border-white bg-[#284B3C] text-[9px] font-bold text-white shadow-xs">
                    {i}
                  </span>
                ))}
              </div>
              <div className="leading-tight">
                <p className="text-[13px] font-bold text-[#202722]">2,400+ students</p>
                <p className="text-[10.5px] font-medium text-[#727A73]">browsed verified stays</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Star size={16} className="fill-[#D97757] text-[#D97757]" />
              <div className="leading-tight">
                <p className="text-[13px] font-bold text-[#202722]">4.8 / 5 satisfaction</p>
                <p className="text-[10.5px] font-medium text-[#727A73]">from student reviews</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-[#284B3C]" />
              <div className="leading-tight">
                <p className="text-[13px] font-bold text-[#202722]">Zero Brokerage</p>
                <p className="text-[10.5px] font-medium text-[#727A73]">direct caretaker contact</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ————— RIGHT : image collage ————— */}
        <div className="relative mx-auto w-full max-w-md sm:max-w-lg lg:max-w-none">
          {/* Subtle brushstroke swoosh behind image */}
          <div aria-hidden="true" className="absolute -top-6 -left-6 z-0 w-44 h-24 pointer-events-none opacity-40">
            <BrushstrokeAccent variant="swoosh" color="forest" className="w-full h-full" />
          </div>

          {/* Main image */}
          <motion.figure
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative z-10 ml-auto w-[82%] overflow-hidden rounded-[2.2rem] rounded-tr-[5rem] shadow-soft border border-white"
          >
            <img
              src="/images/stay-1.jpg"
              alt="Modern verified hostel building near Manav Rachna University"
              className="aspect-[4/5.2] w-full object-cover"
            />
            <figcaption className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-pine-950/80 py-1.5 pl-2.5 pr-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-ivory-100 backdrop-blur-md">
              <BadgeCheck size={13} className="text-[#D97757]" /> Vidyut Co-Living · 0.6 km
            </figcaption>
          </motion.figure>

          {/* Secondary polaroid */}
          <motion.figure
            initial={{ opacity: 0, x: -30, rotate: -8 }}
            animate={{ opacity: 1, x: 0, rotate: -4 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="absolute bottom-20 left-0 z-20 w-[42%] -rotate-4 rounded-2xl border-[6px] border-white bg-white shadow-card sm:bottom-24"
          >
            <img
              src="/images/stay-2.jpg"
              alt="Students in a shared stay room near MRU"
              className="aspect-[4/3.1] w-full rounded-lg object-cover"
            />
            <figcaption className="pt-2 pb-1 text-center text-[10px] font-bold uppercase tracking-[0.12em] text-[#284B3C]">
              Surajkund Residency
            </figcaption>
          </motion.figure>

          {/* Floating starting rent card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="absolute -bottom-4 right-2 z-20 flex items-center gap-3 rounded-2xl border border-[#F0EBE2] bg-white py-2.5 pl-3.5 pr-4 shadow-card backdrop-blur"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#E8EFE8] text-[#284B3C]">
              <IndianRupee size={18} strokeWidth={2.4} />
            </span>
            <span className="leading-tight">
              <span className="block text-[15px] font-extrabold text-[#202722]">
                ₹6,200<span className="text-[11px] font-normal text-[#727A73]">/mo</span>
              </span>
              <span className="block text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#727A73]">
                Starting rent near MRU
              </span>
            </span>
          </motion.div>
        </div>
      </div>

      {/* Marquee of verified properties */}
      <div className="relative border-t border-[#F0EBE2] bg-[#203D32] py-3">
        <div className="flex overflow-hidden">
          <div className="animate-marquee flex shrink-0 items-center whitespace-nowrap">
            {[...MARQUEE, ...MARQUEE].map((name, i) => (
              <span key={i} className="mx-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F7F7F3]/75">
                <span className="size-1 rounded-full bg-[#D97757]" />
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
