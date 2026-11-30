import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import Logo from './Logo'

/**
 * FINAL CTA — a full forest-green night scene: a calm counterpoint to the
 * light, editorial hero. The illustrated doorway glows at the threshold.
 */
export default function FinalCTA() {
  return (
    <section id="find-my-stay" className="relative overflow-hidden bg-pine-900">
      <div aria-hidden="true" className="noise-overlay" />

      {/* Arch window light — soft radial glow behind the illustration */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[44rem] sm:w-[44rem]"
        style={{ background: 'radial-gradient(circle, rgba(196,113,59,0.32) 0%, rgba(196,113,59,0.10) 38%, transparent 70%)' }}
      />
      {/* Horizon hairline */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-pine-950/80 to-transparent" />

      <div className="relative mx-auto max-w-4xl px-5 pb-16 pt-16 text-center sm:px-6 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
        {/* Illustration at the threshold */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-40 sm:w-48 lg:w-52"
        >
          <img
            src="/images/door-illustration.png"
            alt="A house doorway ajar, warmly lit, with a plant and a hanging key — your new place waiting"
            className="relative z-10 w-full drop-shadow-[0_10px_35px_rgba(246,241,230,0.15)]"
          />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="mx-auto mt-4 max-w-3xl font-stencil text-[2rem] leading-[1.12] text-ivory-50 sm:text-5xl sm:leading-[1.08] lg:text-[3.4rem]"
        >
          Your next chapter starts with the <span className="text-terra-400">right place.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.22 }}
          className="mx-auto mt-5 max-w-md text-[15px] font-medium leading-7 text-ivory-100/80"
        >
          Explore stays around MRU and find a place that feels right.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.32 }}
          className="mt-9 flex flex-col items-center gap-4"
        >
          <Link
            to="/login"
            className="group inline-flex items-center gap-3 rounded-full bg-ivory-100 py-4 pl-9 pr-6 text-[13px] font-extrabold uppercase tracking-[0.14em] text-pine-900 shadow-[0_18px_45px_-15px_rgba(0,0,0,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-ivory-50"
          >
            Find My Stay
            <ArrowRight size={18} strokeWidth={2.5} className="transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
          <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-ivory-100/45">
            <MapPin size={11} className="text-terra-400" /> Around Manav Rachna University
          </p>
        </motion.div>
      </div>

      {/* Ground line with the wordmark sitting on it */}
      <div className="relative border-t border-ivory-100/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-6">
          <Logo variant="light" markSize={22} className="opacity-90 [&_span]:!text-[1.1rem] [&_span:last-child]:hidden" />
          <span className="text-[9px] font-extrabold uppercase tracking-[0.3em] text-ivory-100/35">Explore · Compare · Connect</span>
        </div>
      </div>
    </section>
  )
}
