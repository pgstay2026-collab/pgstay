import { useState, useMemo, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Star,
  MapPin,
  BadgeCheck,
  UtensilsCrossed,
  Wifi,
  Shirt,
  Bath,
  BedDouble,
  Scale,
  ArrowRight,
  Check,
  Sparkles,
  Zap,
  Lock,
} from 'lucide-react'
import { useStays } from '../utils/staysStore'
import { useAuthSession } from '../utils/authSession'
import { MAX_COMPARE, type Stay } from '../data/stays'
import { BrushstrokeAccent } from './common/BrushstrokeAccent'

interface Props {
  compare: string[]
  toggleCompare: (id: string) => void
  clearCompare: () => void
  onContact: (stay: Stay) => void
}

const formatINR = (n: number) => n.toLocaleString('en-IN')

export default function CompareStays({ compare, toggleCompare, clearCompare, onContact }: Props) {
  const { isAuthenticated } = useAuthSession()
  const [stays] = useStays()
  const [diffsOnly, setDiffsOnly] = useState(false)

  // If user hasn't selected any stays yet, provide 3 default popular stays
  const hasUserSelected = compare.length > 0
  const activeIds = hasUserSelected ? compare : ['mru-international-hostel', 'vidyut-coliving', 'the-study-nest']

  const selected = useMemo(() => {
    return activeIds
      .map((id) => stays.find((s) => s.id === id))
      .filter((s): s is Stay => Boolean(s))
  }, [activeIds, stays])

  const count = selected.length

  const bestPrice = count ? Math.min(...selected.map((s) => s.price)) : 0
  const bestRating = count ? Math.max(...selected.map((s) => s.rating)) : 0
  const bestDistance = count ? Math.min(...selected.map((s) => s.distance)) : 0

  const allRows: Array<{
    label: string
    icon?: ReactNode
    render: (s: Stay) => ReactNode
    getValue: (s: Stay) => any
    highlight?: (s: Stay) => boolean
    badge?: string
  }> = [
    {
      label: 'Monthly Rent',
      icon: <span className="font-['Allerta_Stencil',sans-serif] text-[11px] text-[#D97757]">₹</span>,
      render: (s) => (
        <>
          <span className="text-[16px] font-extrabold text-[#202722]">₹{formatINR(s.price)}</span>
          <span className="text-[10px] font-bold text-[#727A73]">/mo</span>
        </>
      ),
      getValue: (s) => s.price,
      highlight: (s) => s.price === bestPrice,
      badge: 'Best Value',
    },
    {
      label: 'Distance to MRU',
      icon: <MapPin size={12} className="text-[#284B3C]" />,
      render: (s) => `${s.distance} km (${s.commute.walkMinutes} min walk)`,
      getValue: (s) => s.distance,
      highlight: (s) => s.distance === bestDistance,
      badge: 'Closest',
    },
    {
      label: 'Student Rating',
      icon: <Star size={12} className="fill-[#D97757] text-[#D97757]" />,
      render: (s) => (
        <span className="inline-flex items-center gap-1 font-bold">
          <Star size={12} className="fill-[#D97757] text-[#D97757]" />
          {s.rating} <span className="text-[10px] text-[#727A73]">({s.reviews} reviews)</span>
        </span>
      ),
      getValue: (s) => s.rating,
      highlight: (s) => s.rating === bestRating,
      badge: 'Top Rated',
    },
    {
      label: 'Type & Policy',
      icon: <BadgeCheck size={12} className="text-[#284B3C]" />,
      render: (s) => `${s.type} • ${s.gender}`,
      getValue: (s) => `${s.type}-${s.gender}`,
    },
    {
      label: 'Room Options',
      icon: <BedDouble size={12} className="text-[#284B3C]" />,
      render: (s) => s.roomOptions,
      getValue: (s) => s.roomOptions,
    },
    {
      label: 'Food Plan',
      icon: <UtensilsCrossed size={12} className="text-[#284B3C]" />,
      render: (s) => s.food,
      getValue: (s) => s.food,
    },
    {
      label: 'Wi-Fi Speed',
      icon: <Wifi size={12} className="text-[#284B3C]" />,
      render: (s) => s.wifi,
      getValue: (s) => s.wifi,
    },
    {
      label: 'Laundry Cadence',
      icon: <Shirt size={12} className="text-[#284B3C]" />,
      render: (s) => s.laundry,
      getValue: (s) => s.laundry,
    },
    {
      label: 'Bathroom Format',
      icon: <Bath size={12} className="text-[#284B3C]" />,
      render: (s) => s.bathroom,
      getValue: (s) => s.bathroom,
    },
  ]

  // Filter rows if diffsOnly is active
  const visibleRows = useMemo(() => {
    if (!diffsOnly || count < 2) return allRows
    return allRows.filter((row) => {
      const firstVal = row.getValue(selected[0])
      return selected.some((s) => row.getValue(s) !== firstVal)
    })
  }, [allRows, diffsOnly, selected, count])

  return (
    <section id="compare" className="relative bg-[#F7F7F3] py-16 sm:py-20 lg:py-24 font-['Manrope',sans-serif]">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#F0EBE2] pb-7">
          <div>
            <p className="flex items-center gap-2.5 text-[10.5px] font-extrabold uppercase tracking-[0.3em] text-[#D97757]">
              <span className="inline-block h-px w-8 bg-[#D97757]" />
              Side-by-Side Comparison
            </p>
            <h2 className="mt-3 font-['Allerta_Stencil',sans-serif] text-3xl leading-[1.1] text-[#202722] sm:text-4xl lg:text-[2.75rem]">
              Side by side,{' '}
              <span className="relative inline-block text-[#284B3C]">
                the doubts go away.
                <BrushstrokeAccent
                  variant="underline"
                  color="coral"
                  className="absolute -bottom-2 left-0 w-full h-3.5"
                />
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            {/* Diff Toggle Button */}
            <button
              type="button"
              onClick={() => setDiffsOnly(!diffsOnly)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all border shadow-xs ${
                diffsOnly
                  ? 'bg-[#284B3C] text-white border-[#284B3C]'
                  : 'bg-white text-[#727A73] border-[#F0EBE2] hover:border-[#284B3C]/30 hover:text-[#202722]'
              }`}
            >
              <Zap size={13} className={diffsOnly ? 'text-[#D97757]' : 'text-[#727A73]'} />
              <span>{diffsOnly ? 'Showing Differences Only' : 'Highlight Differences'}</span>
            </button>

            {!hasUserSelected && (
              <span className="text-[11px] font-semibold text-[#D97757] bg-[#F0EBE2] px-3 py-1.5 rounded-full">
                Sample Comparison Loaded
              </span>
            )}
          </div>
        </div>

        {/* Comparison Table (Gated behind Login) */}
        <div className="relative mt-8">
          {!isAuthenticated && (
            <div className="absolute inset-0 z-20 flex items-center justify-center rounded-3xl bg-[#F7F7F3]/70 p-6 backdrop-blur-md">
              <div className="max-w-sm rounded-3xl border border-[#DCE5DD] bg-white p-6 text-center shadow-xl">
                <div className="mx-auto flex size-11 items-center justify-center rounded-2xl bg-[#E1EAE2] text-[#223D2F]">
                  <Lock size={20} />
                </div>
                <h3 className="mt-3.5 text-lg font-extrabold text-[#1C2E24]">
                  Sign in to Compare Stays
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#5C6A62]">
                  Create a free student account or log in to unlock side-by-side rent, walking distance, and meal comparisons.
                </p>
                <Link
                  to="/login?redirect=%2Fcompare"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#223D2F] px-6 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-[#192F24]"
                >
                  <span>Log In / Sign Up</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          )}
          <div className={`overflow-x-auto pb-4 [-webkit-overflow-scrolling:touch] ${!isAuthenticated ? 'select-none pointer-events-none' : ''}`}>
            <div className="min-w-[640px] overflow-hidden rounded-3xl border border-[#F0EBE2] bg-white shadow-xs">
              
              {/* Property Header Row */}
              <div
                className="grid"
                style={{ gridTemplateColumns: `11.5rem repeat(${count}, 1fr)` }}
              >
                {/* Top-left Indicator Cell */}
                <div className="flex flex-col justify-end gap-1.5 border-b border-[#F0EBE2] bg-[#203D32] p-4 text-white">
                  <Scale size={18} className="text-[#D97757]" />
                  <p className="text-[10px] font-bold uppercase tracking-wider text-white/70">
                    Comparing {count} of {MAX_COMPARE}
                  </p>
                  {hasUserSelected ? (
                    <button
                      type="button"
                      onClick={clearCompare}
                      className="text-left text-[11px] font-bold text-[#D97757] hover:underline"
                    >
                      Clear Selection
                    </button>
                  ) : (
                    <span className="text-[10px] text-white/60">
                      Select stays above to customize
                    </span>
                  )}
                </div>

                {/* Stays Headers */}
                {selected.map((s) => (
                  <div
                    key={s.id}
                    className="relative border-b border-l border-[#F0EBE2] bg-[#203D32] p-4 text-white"
                  >
                    {hasUserSelected && (
                      <button
                        type="button"
                        onClick={() => toggleCompare(s.id)}
                        aria-label={`Remove ${s.name}`}
                        className="absolute right-3 top-3 flex size-6 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#D97757] transition-colors"
                      >
                        <X size={13} />
                      </button>
                    )}

                    <div className="aspect-[16/10] overflow-hidden rounded-xl bg-white/10 mb-2.5">
                      <img
                        src={s.image}
                        alt={s.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <h3 className="font-['Allerta_Stencil',sans-serif] text-sm text-white truncate">
                      {s.name}
                    </h3>
                    <p className="text-[11px] text-white/75 truncate mt-0.5">
                      {s.area} • {s.distance} km
                    </p>
                  </div>
                ))}
              </div>

              {/* Data Rows */}
              {visibleRows.map((row, rIdx) => (
                <div
                  key={row.label}
                  className={`grid items-center ${
                    rIdx % 2 === 0 ? 'bg-white' : 'bg-[#F7F7F3]/60'
                  }`}
                  style={{ gridTemplateColumns: `11.5rem repeat(${count}, 1fr)` }}
                >
                  {/* Row Label */}
                  <div className="flex items-center gap-2 border-b border-[#F0EBE2] p-3.5 text-xs font-bold text-[#202722]">
                    {row.icon}
                    <span>{row.label}</span>
                  </div>

                  {/* Property Values */}
                  {selected.map((s) => {
                    const isWinner = row.highlight?.(s)

                    return (
                      <div
                        key={s.id}
                        className={`flex items-center justify-between border-b border-l border-[#F0EBE2] p-3.5 text-xs font-medium text-[#202722] ${
                          isWinner ? 'bg-[#E8EFE8]/40' : ''
                        }`}
                      >
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {row.render(s)}
                          {isWinner && row.badge && (
                            <span className="px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-[#E8EFE8] text-[#284B3C]">
                              {row.badge}
                            </span>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              ))}

              {/* Bottom Connect Action Row */}
              <div
                className="grid items-center bg-white p-3 border-t border-[#F0EBE2]"
                style={{ gridTemplateColumns: `11.5rem repeat(${count}, 1fr)` }}
              >
                <div className="text-xs font-bold text-[#727A73] pl-2">
                  Action
                </div>
                {selected.map((s) => (
                  <div key={s.id} className="border-l border-[#F0EBE2] px-3.5 py-2">
                    <button
                      type="button"
                      onClick={() => onContact(s)}
                      className="w-full py-2.5 rounded-xl bg-[#284B3C] hover:bg-[#203D32] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5"
                    >
                      <span>Connect with Caretaker</span>
                    </button>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
