import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Star,
  MapPin,
  BadgeCheck,
  Wifi,
  UtensilsCrossed,
  Heart,
  Check,
  KeyRound,
  SearchX,
  Sparkles,
  Footprints,
  ArrowRight,
  Lock,
  X,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useStays } from '../utils/staysStore'
import { useAuthSession } from '../utils/authSession'
import { MAX_COMPARE, type StayType, type Gender, type Stay } from '../data/stays'
import { BrushstrokeAccent } from './common/BrushstrokeAccent'
import type { CompareState } from '../App'

interface Props {
  compare: CompareState
  toggleCompare: (id: string) => void
  shortlist: string[]
  toggleShortlist: (id: string) => void
  onContact: (stay: Stay) => void
}

const TYPE_FILTERS: Array<'All' | StayType> = ['All', 'Hostel', 'PG', 'Co-living']
const GENDER_FILTERS: Array<'All' | Gender> = ['All', 'Boys', 'Girls', 'Co-ed']
const BUDGETS = [
  { label: 'Any budget', min: 0, max: Infinity },
  { label: '< ₹7,500', min: 0, max: 7500 },
  { label: '₹7.5k – ₹10k', min: 7500, max: 10000 },
  { label: '> ₹10,000', min: 10000, max: Infinity },
]
const SORTS = [
  { label: 'Recommended', value: 'rec' },
  { label: 'Price: Low → High', value: 'price-asc' },
  { label: 'Closest to Gate', value: 'distance' },
  { label: 'Top Rated', value: 'rating' },
]

const formatINR = (n: number) => n.toLocaleString('en-IN')

export default function ExploreStays({ compare, toggleCompare, shortlist, toggleShortlist, onContact }: Props) {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuthSession()
  const [stays] = useStays()
  const [loginGateOpen, setLoginGateOpen] = useState(false)
  const [type, setType] = useState<'All' | StayType>('All')
  const [gender, setGender] = useState<'All' | Gender>('All')
  const [budgetIdx, setBudgetIdx] = useState(0)
  const [sort, setSort] = useState('rec')
  const [visible, setVisible] = useState(6)
  const [toast, setToast] = useState<{ msg: string; id: number } | null>(null)

  // Track active room-tier preview per card so user can check Single vs Double price without navigating
  const [activeTierByStay, setActiveTierByStay] = useState<Record<string, string>>({})

  const publishedStays = useMemo(() => {
    return stays.filter((s) => !s.status || s.status === 'Published')
  }, [stays])

  const filtered = useMemo(() => {
    const b = BUDGETS[budgetIdx]
    let list = publishedStays.filter(
      (s) =>
        (type === 'All' || s.type === type) &&
        (gender === 'All' || s.gender === gender) &&
        s.price >= b.min &&
        s.price < b.max,
    )
    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, c) => a.price - c.price)
        break
      case 'distance':
        list = [...list].sort((a, c) => a.distance - c.distance)
        break
      case 'rating':
        list = [...list].sort((a, c) => c.rating - a.rating)
        break
      default:
        list = [...list].sort((a, c) => c.rating * c.reviews - a.rating * a.reviews)
    }
    return list
  }, [publishedStays, type, gender, budgetIdx, sort])

  const shown = filtered.slice(0, isAuthenticated ? visible : 3)

  const showCompareToast = (message: string) => {
    setToast({ msg: message, id: Date.now() })
    window.clearTimeout((showCompareToast as any)._t)
    ;(showCompareToast as any)._t = window.setTimeout(() => setToast(null), 3200)
  }

  const handleCompare = (id: string, name: string) => {
    if (!compare.includes(id) && compare.length >= MAX_COMPARE) {
      showCompareToast(`Compare holds ${MAX_COMPARE} stays — remove one to add ${name}`)
      return
    }
    toggleCompare(id)
  }

  return (
    <section id="explore-stays" className="relative bg-[#F7F7F3] py-16 sm:py-20 lg:py-24 font-['Manrope',sans-serif]">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#F0EBE2] pb-7">
          <div>
            <p className="flex items-center gap-2.5 text-[10.5px] font-extrabold uppercase tracking-[0.3em] text-[#D97757]">
              <span className="inline-block h-px w-8 bg-[#D97757]" />
              Explore Accommodations
            </p>
            <h2 className="mt-3 max-w-xl font-['Allerta_Stencil',sans-serif] text-3xl leading-[1.1] text-[#202722] sm:text-4xl lg:text-[2.75rem]">
              Verified homes,{' '}
              <span className="relative inline-block text-[#284B3C]">
                walking distance
                <BrushstrokeAccent
                  variant="underline"
                  color="coral"
                  className="absolute -bottom-2 left-0 w-full h-3.5"
                />
              </span>{' '}
              from campus.
            </h2>
          </div>
          <div className="max-w-[16rem]">
            <p className="text-[12px] font-semibold leading-5 text-[#727A73]">
              Real photos, verified rents, walked-in distances from MRU Main Gate. Zero broker commission.
            </p>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#284B3C] hover:underline mt-2"
            >
              <span>Open Full Discovery & Map</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        {/* Tactile 1-Click Filter Bar */}
        <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            
            {/* Stay Type Pills */}
            <div className="flex items-center rounded-full border border-[#F0EBE2] bg-white p-1 shadow-xs" role="group" aria-label="Stay type">
              {TYPE_FILTERS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => { setType(t); setVisible(6) }}
                  aria-pressed={type === t}
                  className={`rounded-full px-3.5 py-1.5 text-[11.5px] font-bold transition-all ${
                    type === t ? 'bg-[#284B3C] text-white shadow-xs' : 'text-[#727A73] hover:text-[#202722]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Gender Policy Pills */}
            <div className="flex items-center rounded-full border border-[#F0EBE2] bg-white p-1 shadow-xs" role="group" aria-label="Gender policy">
              {GENDER_FILTERS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => { setGender(g); setVisible(6) }}
                  aria-pressed={gender === g}
                  className={`rounded-full px-3 py-1.5 text-[11.5px] font-bold transition-all ${
                    gender === g ? 'bg-[#284B3C] text-white shadow-xs' : 'text-[#727A73] hover:text-[#202722]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>

            {/* Quick 1-Click Budget Pills (Replaced awkward dropdown) */}
            <div className="flex items-center rounded-full border border-[#F0EBE2] bg-white p-1 shadow-xs overflow-x-auto no-scrollbar">
              {BUDGETS.map((b, i) => (
                <button
                  key={b.label}
                  type="button"
                  onClick={() => { setBudgetIdx(i); setVisible(6) }}
                  className={`rounded-full px-3 py-1.5 text-[11.5px] font-bold transition-all shrink-0 ${
                    budgetIdx === i ? 'bg-[#D97757] text-white shadow-xs' : 'text-[#727A73] hover:text-[#202722]'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>

          </div>

          {/* Sort & Count */}
          <div className="flex items-center justify-between gap-3 lg:justify-end">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#727A73]">
              {filtered.length} {filtered.length === 1 ? 'stay' : 'stays'} available
            </span>

            <div className="flex items-center rounded-full border border-[#F0EBE2] bg-white px-2 py-1 shadow-xs">
              <span className="text-[11px] text-[#727A73] pl-2 font-semibold">Sort:</span>
              <select
                aria-label="Sort listings"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-transparent py-1 pl-1.5 pr-2 text-xs font-bold text-[#202722] focus:outline-none cursor-pointer"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Accommodation Cards Grid */}
        {shown.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-[#284B3C]/25 py-20 text-center bg-white">
            <SearchX size={34} className="text-[#284B3C]/50" strokeWidth={1.6} />
            <div>
              <p className="font-['Allerta_Stencil',sans-serif] text-lg text-[#202722]">
                No accommodations in this price bracket.
              </p>
              <p className="mt-1 text-xs font-medium text-[#727A73]">
                Try adjusting the budget filter or selecting "All" stay formats.
              </p>
            </div>
            <button
              type="button"
              onClick={() => { setType('All'); setGender('All'); setBudgetIdx(0) }}
              className="rounded-full bg-[#284B3C] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-xs hover:bg-[#203D32]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((stay, idx) => {
              const inCompare = compare.includes(stay.id)
              const saved = shortlist.includes(stay.id)
              const isClosest = stay.distance <= 0.6

              // Selected room tier on this card (defaulting to first tier)
              const selectedTierId = activeTierByStay[stay.id] || stay.roomTiers?.[0]?.id || 'default'
              const selectedTier = stay.roomTiers?.find((t) => t.id === selectedTierId) || {
                id: 'default',
                name: stay.roomOptions,
                price: stay.price,
              }

              return (
                <article
                  key={stay.id}
                  onClick={() => {
                    if (!isAuthenticated) {
                      setLoginGateOpen(true)
                      return
                    }
                    navigate(`/property/${stay.id}`)
                  }}
                  className="group cursor-pointer flex flex-col overflow-hidden rounded-3xl border border-[#F0EBE2] bg-white shadow-xs hover:border-[#284B3C]/35 hover:shadow-md transition-all duration-300"
                >
                  {/* Photo Container with Verified & Walk Badges */}
                  <div className="relative h-48 overflow-hidden bg-[#E8EFE8]">
                    <img
                      src={stay.image}
                      alt={stay.name}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />

                    {/* Top Left Badges */}
                    <div className="absolute left-3 top-3 flex items-center gap-1.5 flex-wrap">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#203D32]/85 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-xs">
                        <BadgeCheck size={12} className="text-[#D97757]" />
                        <span>Verified</span>
                      </span>

                      {isClosest && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D97757] text-white text-[10px] font-bold uppercase tracking-wider shadow-xs animate-pulse">
                          <Footprints size={11} />
                          <span>~{stay.commute.walkMinutes} min walk</span>
                        </span>
                      )}
                    </div>

                    {/* Save to Shortlist Heart */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        if (!isAuthenticated) {
                          setLoginGateOpen(true)
                          return
                        }
                        toggleShortlist(stay.id)
                      }}
                      aria-pressed={saved}
                      aria-label={saved ? 'Remove from shortlist' : 'Save to shortlist'}
                      className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-black/40 backdrop-blur-md transition-all hover:scale-110 hover:bg-black/60"
                    >
                      <Heart
                        size={16}
                        strokeWidth={2.2}
                        className={saved ? 'fill-[#D97757] text-[#D97757]' : 'text-white'}
                      />
                    </button>

                    {/* Bottom Title & Campus Distance */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2 text-white">
                      <div className="min-w-0">
                        <Link to={`/property/${stay.id}`} className="hover:underline">
                          <h3 className="font-['Allerta_Stencil',sans-serif] text-base leading-tight truncate">
                            {stay.name}
                          </h3>
                        </Link>
                        <p className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-white/80 truncate">
                          <MapPin size={11} className="text-[#D97757] shrink-0" />
                          <span>
                            {isAuthenticated
                              ? `${stay.area} • ${stay.distance} km to gate`
                              : 'Near MRU • Sign in for exact location'}
                          </span>
                        </p>
                      </div>

                      <span className="flex shrink-0 items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[11px] font-bold text-[#202722] shadow-xs">
                        <Star size={11} className="fill-[#D97757] text-[#D97757]" />
                        <span>{stay.rating}</span>
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="flex grow flex-col p-4 sm:p-5 space-y-3.5">
                    
                    {/* Quick Meta Pills */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#727A73]">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E8EFE8] text-[#284B3C] font-bold text-[10.5px]">
                        {stay.type} • {stay.gender}
                      </span>
                      <span className="flex items-center gap-1">
                        <UtensilsCrossed size={12} className="text-[#284B3C]" />
                        <span>{stay.food}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Wifi size={12} className="text-[#284B3C]" />
                        <span>{stay.wifi}</span>
                      </span>
                    </div>

                    {/* Fast Room-Tier Selector (Directly on the Card!) */}
                    {stay.roomTiers && stay.roomTiers.length > 0 && (
                      <div className="pt-2 border-t border-[#F0EBE2]">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#727A73] block mb-1.5">
                          Room Occupancy Pricing:
                        </span>
                        <div className="grid grid-cols-3 gap-1.5">
                          {stay.roomTiers.map((tier) => {
                            const isTierSelected = tier.id === selectedTierId
                            return (
                              <button
                                key={tier.id}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setActiveTierByStay((prev) => ({ ...prev, [stay.id]: tier.id }))
                                }}
                                className={`p-1.5 rounded-xl text-left border transition-all ${
                                  isTierSelected
                                    ? 'bg-[#E8EFE8] border-[#284B3C] ring-1 ring-[#284B3C]'
                                    : 'bg-[#F7F7F3] border-[#F0EBE2] hover:border-[#284B3C]/30'
                                }`}
                              >
                                <span className="block text-[10px] font-bold text-[#202722] truncate">
                                  {tier.name.split(' ')[0]}
                                </span>
                                <span className="block font-['Allerta_Stencil',sans-serif] text-[11px] text-[#284B3C]">
                                  {isAuthenticated ? `₹${formatINR(tier.price)}` : '₹••••'}
                                </span>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )}

                    {/* Price Display */}
                    <div className="pt-2 border-t border-[#F0EBE2] flex items-baseline justify-between">
                      <div>
                        <span className="font-['Allerta_Stencil',sans-serif] text-xl font-bold text-[#202722]">
                          {isAuthenticated ? `₹${formatINR(selectedTier.price)}` : '₹••••'}
                        </span>
                        <span className="text-xs text-[#727A73] font-semibold"> / mo</span>
                        <span className="block text-[10px] text-[#D97757] font-bold">
                          {isAuthenticated ? selectedTier.name : 'Login to unlock tariff'}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-[#727A73]">
                        {isAuthenticated ? 'Zero Brokerage' : 'Members Only'}
                      </span>
                    </div>

                    {/* Actions Row */}
                    <div className="mt-auto pt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          if (!isAuthenticated) {
                            setLoginGateOpen(true)
                            return
                          }
                          handleCompare(stay.id, stay.name)
                        }}
                        aria-pressed={inCompare}
                        className={`flex-1 h-9 rounded-xl border text-[11px] font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1 ${
                          inCompare
                            ? 'bg-[#284B3C] text-white border-[#284B3C]'
                            : 'border-[#F0EBE2] bg-[#F7F7F3] text-[#202722] hover:border-[#284B3C]/40'
                        }`}
                      >
                        {inCompare ? <><Check size={12} strokeWidth={3} /> Added</> : 'Compare'}
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          if (!isAuthenticated) {
                            setLoginGateOpen(true)
                            return
                          }
                          onContact(stay)
                        }}
                        className="flex-1 h-9 rounded-xl bg-[#284B3C] hover:bg-[#203D32] text-white text-[11px] font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1 shadow-xs"
                      >
                        {isAuthenticated ? <KeyRound size={12} /> : <Lock size={12} />}
                        <span>{isAuthenticated ? 'Contact' : 'Unlock'}</span>
                      </button>
                    </div>

                  </div>
                </article>
              )
            })}
          </div>
        )}

        {/* Show More Button */}
        {visible < filtered.length && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => {
                if (!isAuthenticated) {
                  setLoginGateOpen(true)
                  return
                }
                setVisible((v) => v + 3)
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#284B3C]/30 px-8 py-3 text-xs font-bold uppercase tracking-wider text-[#202722] bg-white hover:bg-[#E8EFE8] hover:border-[#284B3C] transition-all shadow-xs"
            >
              <span>Show {Math.min(3, filtered.length - visible)} more accommodations</span>
              <ArrowRight size={13} />
            </button>
          </div>
        )}

      </div>

      {/* Toast Notice */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            role="status"
            className="fixed bottom-6 left-1/2 z-50 w-[min(92vw,24rem)] -translate-x-1/2 rounded-2xl bg-[#202722] px-5 py-3 text-center text-xs font-bold text-white shadow-xl border border-white/10"
          >
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Growth Gate Modal: Unlock More Accommodations */}
      <AnimatePresence>
        {loginGateOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLoginGateOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 w-full max-w-sm rounded-3xl border border-[#E5EAE6] bg-white p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLoginGateOpen(false)}
                aria-label="Close"
                className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full bg-[#F7F7F3] text-[#5C6A62] hover:text-[#1C2E24]"
              >
                <X size={16} />
              </button>

              <div className="flex size-11 items-center justify-center rounded-2xl bg-[#E1EAE2] text-[#223D2F]">
                <Lock size={20} />
              </div>

              <h3 className="mt-4 text-lg font-extrabold text-[#1C2E24]">
                Unlock All 50+ Verified Stays
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#5C6A62]">
                Log in or create a free student account to browse all verified hostels &amp; PGs, compare rent, and contact caretakers directly.
              </p>

              <div className="mt-6 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setLoginGateOpen(false)}
                  className="flex-1 rounded-full border border-[#E5EAE6] py-2.5 text-[13px] font-semibold text-[#5C6A62] hover:bg-[#F7F7F3]"
                >
                  Maybe Later
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/login?redirect=%2Fexplore')}
                  className="flex-1 rounded-full bg-[#223D2F] py-2.5 text-[13px] font-bold text-white hover:bg-[#192F24]"
                >
                  Log In →
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
