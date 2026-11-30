import { motion } from 'framer-motion'

/**
 * HOW IT WORKS — an editorial, journal-like sequence rather than three cards.
 * One connected hand-drawn path runs beneath the three stages on desktop;
 * on mobile the path becomes a vertical hairline with staggered content.
 */
export default function HowItWorks() {
  const stages = [
    {
      num: '01',
      title: 'Discover',
      copy: 'Explore hostels and PGs around MRU.',
      detail: 'Every verified property near campus — photos, rents and real distances from the main gate — in one place.',
    },
    {
      num: '02',
      title: 'Compare',
      copy: 'Evaluate prices, room options, distance, and facilities.',
      detail: 'Line up to three stays side by side. Rent, food, Wi-Fi, laundry — the honest picture before you decide.',
    },
    {
      num: '03',
      title: 'Connect',
      copy: 'Contact the property that suits you.',
      detail: 'One tap from your YAHIN account reaches the property manager. Visit, confirm, and move in.',
    },
  ]

  return (
    <section id="how-it-works" className="relative overflow-hidden bg-ivory-100 py-16 sm:py-20 lg:py-24">
      {/* Ghost numeral watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-1.5rem] top-6 select-none font-stencil text-[9rem] leading-none text-pine-900/[0.045] sm:text-[13rem] lg:text-[15rem]"
      >
        123
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        {/* ————— Header: editorial split ————— */}
        <div className="grid grid-cols-1 gap-6 border-b border-pine-900/12 pb-10 md:grid-cols-12 md:items-end md:gap-10">
          <div className="md:col-span-8">
            <p className="flex items-center gap-2.5 text-[10.5px] font-extrabold uppercase tracking-[0.3em] text-terra-600">
              <span className="inline-block size-1.5 rounded-full bg-terra-500" />
              A better way to find your stay
            </p>
            <h2 className="mt-4 max-w-2xl font-stencil text-[2.1rem] leading-[1.08] text-pine-900 sm:text-5xl sm:leading-[1.04]">
              Three steps closer<br />
              to your <span className="text-pine-600">new place.</span>
            </h2>
          </div>
          <p className="md:col-span-4 md:pb-2 md:text-right">
            <span className="text-[12px] font-semibold leading-6 text-body/75">
              No broker chains. No forwarded PDFs.<br className="hidden md:block" />
              Just the straight path from search to your key.
            </span>
          </p>
        </div>

        {/* ————— The journey ————— */}
        <div className="relative mt-12 md:mt-16">
          {/* Connecting path — desktop: a long hand-drawn undulating line across all three stages */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-0 top-[4.4rem] hidden h-24 w-full lg:block"
            fill="none"
          >
            <path
              d="M30 84 C 180 30, 300 96, 420 56 S 660 30, 780 70 S 1010 96, 1170 44"
              stroke="#1f4732"
              strokeOpacity="0.35"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="1 14"
            />
            {/* Pencil dots at each station */}
            <circle cx="210" cy="52" r="5" fill="#c4713b" />
            <circle cx="600" cy="44" r="5" fill="#c4713b" />
            <circle cx="990" cy="72" r="5" fill="#c4713b" />
          </svg>

          {/* Connecting hairline — mobile: vertical thread down the left rail */}
          <div aria-hidden="true" className="absolute bottom-8 left-[1.35rem] top-4 w-px bg-pine-800/15 lg:hidden" />

          <ol className="grid grid-cols-1 gap-y-10 lg:grid-cols-3 lg:gap-x-12">
            {stages.map((stage, i) => (
              <motion.li
                key={stage.num}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: i * 0.14 }}
                className={`relative flex gap-5 pl-14 lg:block lg:pl-0 ${
                  i === 1 ? 'lg:mt-20' : i === 2 ? 'lg:mt-40' : ''
                }`}
              >
                {/* Mobile station dot on the vertical thread */}
                <span aria-hidden="true" className="absolute left-[0.83rem] top-2 flex size-[1.05rem] items-center justify-center lg:hidden">
                  <span className="absolute size-full rounded-full border border-terra-500/60" />
                  <span className="size-[0.45rem] rounded-full bg-terra-500" />
                </span>

                {/* Stage marker: big stencil numeral + word */}
                <div className="flex items-baseline gap-4">
                  <span className="font-stencil text-[4.5rem] leading-none text-pine-800/90 sm:text-8xl lg:text-[6.5rem]">
                    {stage.num}
                  </span>
                  <span aria-hidden="true" className="mb-1 hidden h-px grow bg-pine-800/15 lg:block" />
                </div>

                <div className="mt-1 lg:mt-4 lg:max-w-xs">
                  <h3 className="font-stencil text-[1.65rem] leading-none text-pine-900 sm:text-3xl">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] font-bold leading-snug text-pine-800">
                    {stage.copy}
                  </p>
                  <p className="mt-2 hidden text-[12px] font-medium leading-6 text-body/75 sm:block">
                    {stage.detail}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>

          {/* Hand-drawn arrow leaving the last stage toward the CTA */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 90"
            fill="none"
            className="pointer-events-none absolute -bottom-2 right-4 hidden w-36 rotate-[8deg] lg:block"
          >
            <path d="M12 12 C 80 60, 140 56, 196 34" stroke="#c4713b" strokeOpacity="0.85" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0.5 9" />
            <path d="M182 22 L 200 33 L 184 44" stroke="#c4713b" strokeOpacity="0.9" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* ————— Closing micro-line ————— */}
        <p className="mt-12 border-t border-pine-900/12 pt-6 text-center text-[11px] font-extrabold uppercase tracking-[0.28em] text-body/60 lg:mt-16">
          Search <span className="text-terra-600">→</span> Shortlist <span className="text-terra-600">→</span> Step inside
        </p>
      </div>
    </section>
  )
}
