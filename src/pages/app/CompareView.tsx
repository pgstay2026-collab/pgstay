import { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MapPin,
  UtensilsCrossed,
  Wifi,
  Shirt,
  Bath,
  ArrowRight,
  ArrowLeft,
  X,
  Plus,
  Check,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Clock,
  Zap,
  Info,
} from 'lucide-react'
import { type Stay } from '../../data/stays'
import { useStays } from '../../utils/staysStore'
import { useComparedStays, MAX_COMPARE } from '../../utils/compareStays'
import { useSavedStays } from '../../utils/savedStays'
import { BrushstrokeAccent } from '../../components/common/BrushstrokeAccent'

type Priority = 'distance' | 'price' | 'food' | 'roommates'

interface PriorityOption {
  id: Priority
  label: string
  sublabel: string
  icon: string
}

const PRIORITIES: PriorityOption[] = [
  { id: 'distance', label: 'Closer to MRU', sublabel: 'Shortest commute on foot', icon: '📍' },
  { id: 'price', label: 'Lower monthly fee', sublabel: 'Best value for money', icon: '🏷️' },
  { id: 'food', label: 'Food included', sublabel: 'Daily 3-meal dining plan', icon: '🍲' },
  { id: 'roommates', label: 'Fewer roommates', sublabel: 'Private or double sharing', icon: '🛏️' },
]

export default function CompareView() {
  const navigate = useNavigate()
  const [stays] = useStays()
  const [comparedIds, toggleCompare, setComparedStays, clearCompare] = useComparedStays()
  const [savedIds] = useSavedStays()

  // Selected priority filters
  const [activePriorities, setActivePriorities] = useState<Priority[]>([])
  const [showDiffOnly, setShowDiffOnly] = useState(false)

  // Modal / selector for adding properties
  const [isPickerOpen, setIsPickerOpen] = useState(false)

  // Current stays being compared
  const comparedStays = useMemo(() => {
    return comparedIds
      .map((id) => stays.find((s) => s.id === id))
      .filter((s): s is Stay => Boolean(s))
  }, [comparedIds, stays])

  const count = comparedStays.length

  // Calculate comparative metrics
  const minPrice = useMemo(() => {
    if (count === 0) return 0
    return Math.min(...comparedStays.map((s) => s.price))
  }, [comparedStays, count])

  const minDistance = useMemo(() => {
    if (count === 0) return 0
    return Math.min(...comparedStays.map((s) => s.distance))
  }, [comparedStays, count])

  const togglePriority = (id: Priority) => {
    setActivePriorities((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    )
  }

  // Properties available to add (not already compared)
  const availableToAdd = useMemo(() => {
    return stays.filter((s) => !comparedIds.includes(s.id))
  }, [comparedIds, stays])

  // Saved properties available to add
  const savedAvailableToAdd = useMemo(() => {
    return availableToAdd.filter((s) => savedIds.includes(s.id))
  }, [availableToAdd, savedIds])

  const handleAddStay = (id: string) => {
    if (comparedIds.length >= MAX_COMPARE) return
    toggleCompare(id)
    setIsPickerOpen(false)
  }

  // Helper check for food priority
  const hasFullMeals = (s: Stay) => {
    const text = (s.food + ' ' + (s.dining?.plan || '')).toLowerCase()
    return text.includes('3 meals') || text.includes('3 fresh meals')
  }

  // Helper check for fewer roommates (single or double available)
  const hasFewRoommates = (s: Stay) => {
    const text = (s.roomOptions || '').toLowerCase()
    return text.includes('single') || text.includes('private') || text.includes('double')
  }

  return (
    <div className="relative min-h-[calc(100vh-76px)] bg-[#F7F7F3] text-[#202722] selection:bg-[#E8EFE8] selection:text-[#284B3C]">
      {/* Visual Signature: Painterly subtle ambient wash */}
      <div className="absolute top-0 right-0 w-[450px] h-[300px] pointer-events-none opacity-30 z-0">
        <BrushstrokeAccent variant="wash" color="sage" className="w-full h-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-28 sm:px-6 sm:pt-12 sm:pb-32 lg:px-8">
        {/* ————— NAVIGATION BREADCRUMB / RETURN ————— */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/saved"
            className="group inline-flex items-center gap-2 text-xs font-bold text-[#727A73] transition-colors hover:text-[#202722]"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
            <span>Return to Saved Stays</span>
          </Link>

          {count > 0 && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowDiffOnly(!showDiffOnly)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all border shadow-xs ${
                  showDiffOnly
                    ? 'bg-[#284B3C] text-white border-[#284B3C]'
                    : 'bg-white text-[#727A73] border-[#F0EBE2] hover:text-[#202722]'
                }`}
              >
                <Zap size={12} className={showDiffOnly ? 'text-[#D97757]' : 'text-[#727A73]'} />
                <span>{showDiffOnly ? 'Differences Only' : 'Highlight Diffs'}</span>
              </button>

              <span className="text-xs font-semibold text-[#727A73]">
                Comparing {count} of {MAX_COMPARE}
              </span>
              <button
                type="button"
                onClick={clearCompare}
                className="text-xs font-bold text-[#727A73] transition-colors hover:text-red-700"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* ————— PAGE INTRODUCTION ————— */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end border-b border-[#F0EBE2] pb-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F0EBE2] bg-[#E8EFE8] py-1 pl-2.5 pr-3 text-[11px] font-bold uppercase tracking-widest text-[#284B3C] mb-3">
              <span className="size-1.5 rounded-full bg-[#D97757]" />
              <span>Side-by-Side Evaluation</span>
            </div>

            <h1 className="font-['Allerta_Stencil',sans-serif] text-3xl tracking-tight text-[#202722] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
              The Right Stay,{' '}
              <span className="relative inline-block text-[#284B3C]">
                Side by Side.
                <BrushstrokeAccent
                  variant="underline"
                  color="coral"
                  className="absolute -bottom-2 left-0 w-full h-3.5"
                />
              </span>
            </h1>

            <p className="mt-3 text-sm sm:text-base text-[#727A73] font-normal leading-relaxed">
              Compare walking distances to MRU, true monthly costs, room formats, and mess plans with zero guesswork.
            </p>
          </div>

          {count > 0 && count < MAX_COMPARE && (
            <button
              type="button"
              onClick={() => setIsPickerOpen(true)}
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#F0EBE2] bg-white px-4 py-2.5 text-xs font-bold text-[#202722] shadow-xs transition hover:border-[#284B3C]/40 md:self-auto"
            >
              <Plus size={15} />
              <span>Add Stay to Compare</span>
            </button>
          )}
        </div>

      {/* ————— PERSONALIZED PRIORITIES SELECTOR ————— */}
      {count > 0 && (
        <div className="mt-8 rounded-2xl border border-[#173627]/10 bg-white/70 p-4 sm:p-5 backdrop-blur-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-[#C4713B]" />
                <span className="text-[12px] font-bold uppercase tracking-wider text-[#173627]">
                  Personalised Priorities
                </span>
              </div>
              <p className="mt-0.5 text-[12.5px] text-body/70">
                Select what matters most to you to highlight differences where they count.
              </p>
            </div>

            {activePriorities.length > 0 && (
              <button
                type="button"
                onClick={() => setActivePriorities([])}
                className="self-start text-[11.5px] font-bold text-[#C4713B] hover:underline sm:self-auto"
              >
                Reset priorities
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2.5">
            {PRIORITIES.map((p) => {
              const active = activePriorities.includes(p.id)
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => togglePriority(p.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[12.5px] font-bold transition-all ${
                    active
                      ? 'border border-[#284B3C] bg-[#284B3C] text-[#F7F7F3] shadow-sm'
                      : 'border border-[#173627]/15 bg-white text-[#173627] hover:border-[#173627]/30 hover:bg-[#F7F7F3]'
                  }`}
                >
                  <span>{p.icon}</span>
                  <span>{p.label}</span>
                  {active && <Check size={13} className="stroke-[3]" />}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* ————— EMPTY STATE (0 properties) ————— */}
      {count === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="my-12 overflow-hidden rounded-[2.5rem] border border-[#173627]/10 bg-white p-8 text-center sm:p-14"
        >
          <div className="mx-auto max-w-lg">
            <div className="mx-auto flex size-20 items-center justify-center rounded-3xl bg-[#E3ECE4]/80 p-3">
              <img
                src="/images/door-illustration.png"
                alt="YAHIN Door Illustration"
                className="h-full w-full object-contain"
              />
            </div>

            <h2 className="mt-6 font-stencil text-2xl text-[#173627] sm:text-3xl">
              No stays selected yet
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-body/75">
              Select two or three accommodations to inspect prices, walking distances to MRU, room
              configurations, and food inclusions side by side.
            </p>

            {/* Quick-pick from popular stays */}
            <div className="mt-8 border-t border-[#173627]/10 pt-8 text-left">
              <span className="text-[11.5px] font-bold uppercase tracking-wider text-body/60">
                Or compare from these popular student stays near campus:
              </span>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {stays.slice(0, 3).map((stay) => (
                  <div
                    key={stay.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#173627]/10 bg-[#FBF9F1] p-3.5 transition hover:border-[#173627]/25"
                  >
                    <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#E3ECE4]">
                      <img src={stay.image} alt={stay.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="mt-2.5">
                      <h4 className="font-stencil text-[14px] text-[#173627] truncate">{stay.name}</h4>
                      <p className="text-[12px] font-medium text-body/70">
                        ₹{stay.price.toLocaleString('en-IN')}/mo · {stay.distance} km from MRU
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddStay(stay.id)}
                      className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#284B3C] py-1.5 text-[11.5px] font-bold text-[#F7F7F3] hover:bg-[#1F3E30]"
                    >
                      <Plus size={13} />
                      <span>Compare</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/saved"
                className="inline-flex items-center gap-2 rounded-full border border-[#173627]/20 bg-white px-5 py-2.5 text-[12.5px] font-bold text-[#173627] hover:bg-[#F7F7F3]"
              >
                <span>View Saved Stays</span>
              </Link>
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-full bg-[#284B3C] px-5 py-2.5 text-[12.5px] font-bold text-[#F7F7F3] hover:bg-[#1F3E30]"
              >
                <span>Explore All Stays</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </motion.div>
      )}

      {/* ————— UNDER-CAPACITY PROMPT (Only 1 property selected) ————— */}
      {count === 1 && (
        <div className="my-6 rounded-2xl border border-[#C4713B]/30 bg-[#FFF9F3] p-4 text-[13px] text-[#173627] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Info size={16} className="text-[#C4713B] shrink-0" />
            <span>
              You have selected <strong>{comparedStays[0].name}</strong>. Add at least one more
              property to unlock full side-by-side comparison.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsPickerOpen(true)}
            className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#C4713B] px-3.5 py-1.5 text-[12px] font-bold text-white hover:bg-[#B0602D] sm:self-auto shrink-0"
          >
            <Plus size={13} />
            <span>Choose second property</span>
          </button>
        </div>
      )}

      {/* ————— MAIN COMPARISON SECTION ————— */}
      {count > 0 && (
        <div className="mt-10">
          {/* Mobile swipe helper */}
          {count > 1 && (
            <div className="flex items-center justify-between pb-3 lg:hidden text-[11.5px] font-semibold text-body/60">
              <span className="inline-flex items-center gap-1.5 text-[#173627]">
                <span>←</span>
                <span>Swipe across to view all stays</span>
                <span>→</span>
              </span>
              <span>Comparing {count} properties</span>
            </div>
          )}

          {/* Scroll container on mobile with horizontal snap */}
          <div className="overflow-x-auto pb-6">
            <div className="min-w-[760px] lg:min-w-full">
              {/* HEADER CARDS ROW */}
              <div
                className="grid gap-5 border-b border-[#173627]/15 pb-8"
                style={{
                  gridTemplateColumns: `200px repeat(${count}, minmax(0, 1fr)) ${
                    count < MAX_COMPARE ? 'minmax(0, 1fr)' : ''
                  }`,
                }}
              >
                {/* Left label column */}
                <div className="flex flex-col justify-end pb-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#173627]/50">
                    Accommodations
                  </span>
                  <p className="mt-1 text-[13px] text-body/70">
                    Comparing {count} stays side by side
                  </p>
                </div>

                {/* Property Columns */}
                {comparedStays.map((stay) => {
                  const isMinDist = activePriorities.includes('distance') && stay.distance === minDistance
                  const isMinPrice = activePriorities.includes('price') && stay.price === minPrice
                  const isFullFood = activePriorities.includes('food') && hasFullMeals(stay)
                  const isFewRoomies = activePriorities.includes('roommates') && hasFewRoommates(stay)

                  return (
                    <div
                      key={stay.id}
                      className="group relative flex flex-col justify-between rounded-3xl border border-[#173627]/12 bg-white p-4 shadow-sm transition-all hover:shadow-md"
                    >
                      {/* Remove Button */}
                      <button
                        type="button"
                        onClick={() => toggleCompare(stay.id)}
                        aria-label={`Remove ${stay.name} from comparison`}
                        className="absolute right-3 top-3 z-10 flex size-7 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-red-600"
                        title="Remove from comparison"
                      >
                        <X size={14} />
                      </button>

                      {/* Property Image */}
                      <Link
                        to={`/property/${stay.id}`}
                        className="relative block aspect-[16/10] overflow-hidden rounded-2xl bg-[#E3ECE4]"
                      >
                        <img
                          src={stay.image}
                          alt={stay.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                        <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[10.5px] font-bold text-[#173627]">
                          <MapPin size={10} className="text-[#C4713B]" />
                          <span>{stay.distance} km from MRU</span>
                        </span>
                      </Link>

                      {/* Header Text & Badges */}
                      <div className="mt-4 flex-1">
                        <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#C4713B]">
                          <span>{stay.type}</span>
                          <span>•</span>
                          <span>{stay.gender}</span>
                        </div>

                        <Link to={`/property/${stay.id}`} className="mt-1 block">
                          <h3 className="font-stencil text-lg text-[#173627] transition hover:text-[#284B3C]">
                            {stay.name}
                          </h3>
                        </Link>
                        <p className="text-[12px] text-body/65">{stay.area}</p>

                        {/* Price Callout */}
                        <div className="mt-3 flex items-baseline gap-1 border-t border-[#173627]/10 pt-2.5">
                          <span className="text-[12px] font-bold text-body/60">Starts at</span>
                          <span className="font-stencil text-2xl tracking-tight text-[#173627]">
                            ₹{stay.price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[11.5px] font-bold text-body/55">/month</span>
                        </div>

                        {/* Dynamic Priority Badges (Meaningful, grounded in data) */}
                        <div className="mt-3 flex flex-col gap-1.5 min-h-[32px]">
                          {isMinDist && (
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#284B3C]/10 px-2.5 py-1 text-[11.5px] font-bold text-[#284B3C]">
                              <CheckCircle2 size={13} />
                              <span>Closest to MRU ({stay.commute.walkMinutes}m walk)</span>
                            </span>
                          )}
                          {isMinPrice && (
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#C4713B]/10 px-2.5 py-1 text-[11.5px] font-bold text-[#C4713B]">
                              <CheckCircle2 size={13} />
                              <span>Lowest starting monthly rent</span>
                            </span>
                          )}
                          {isFullFood && (
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#284B3C]/10 px-2.5 py-1 text-[11.5px] font-bold text-[#284B3C]">
                              <CheckCircle2 size={13} />
                              <span>Full 3 fresh meals included</span>
                            </span>
                          )}
                          {isFewRoomies && (
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#284B3C]/10 px-2.5 py-1 text-[11.5px] font-bold text-[#284B3C]">
                              <CheckCircle2 size={13} />
                              <span>Single & Double options</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Detail CTA */}
                      <Link
                        to={`/property/${stay.id}`}
                        className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#173627]/15 bg-[#F7F7F3] py-2 text-[12px] font-bold text-[#173627] transition hover:border-[#173627]/30 hover:bg-[#E3ECE4]"
                      >
                        <span>View Stay Details</span>
                        <ExternalLink size={12} />
                      </Link>
                    </div>
                  )
                })}

                {/* Slot to add another stay if < 3 */}
                {count < MAX_COMPARE && (
                  <button
                    type="button"
                    onClick={() => setIsPickerOpen(true)}
                    className="group flex min-h-[360px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-[#173627]/20 bg-white/40 p-6 text-center transition hover:border-[#284B3C] hover:bg-[#E3ECE4]/30"
                  >
                    <div className="flex size-14 items-center justify-center rounded-full bg-[#E3ECE4] text-[#284B3C] transition-transform group-hover:scale-110">
                      <Plus size={22} />
                    </div>
                    <span className="mt-4 font-stencil text-base text-[#173627]">
                      Add {count === 1 ? 'second' : 'third'} stay
                    </span>
                    <p className="mt-1 max-w-[180px] text-[12px] text-body/65">
                      Select another accommodation to compare
                    </p>
                  </button>
                )}
              </div>

              {/* ————— SECTION 1: MONTHLY FEES & ROOM OPTIONS ————— */}
              <div className="py-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-stencil text-xs text-[#C4713B]">01</span>
                  <h4 className="text-[12.5px] font-extrabold uppercase tracking-wider text-[#173627]">
                    Monthly Fees & Room Arrangements
                  </h4>
                  {activePriorities.includes('price') && (
                    <span className="rounded-full bg-[#C4713B]/10 px-2 py-0.5 text-[10.5px] font-bold text-[#C4713B]">
                      Priority highlighted
                    </span>
                  )}
                </div>

                <div className="divide-y divide-[#173627]/8 rounded-2xl border border-[#173627]/10 bg-white/70 backdrop-blur-sm">
                  {/* Base monthly fee */}
                  <ComparisonRow
                    label="Starting Monthly Rent"
                    sublabel="Includes baseline utilities"
                    count={count}
                    highlighted={activePriorities.includes('price')}
                    showDiffOnly={showDiffOnly}
                    diffKey={(s) => s.price}
                    render={(stay) => (
                      <div>
                        <div className="flex items-baseline gap-1">
                          <span className="font-stencil text-xl text-[#173627]">
                            ₹{stay.price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[11.5px] font-bold text-body/60">/mo</span>
                        </div>
                        {stay.price === minPrice && count > 1 && (
                          <span className="text-[11px] font-bold text-[#C4713B]">
                            Lowest starting rate
                          </span>
                        )}
                      </div>
                    )}
                    comparedStays={comparedStays}
                  />

                  {/* Room sharing configurations */}
                  <ComparisonRow
                    label="Room Options"
                    sublabel="Sharing arrangements"
                    count={count}
                    highlighted={activePriorities.includes('roommates')}
                    showDiffOnly={showDiffOnly}
                    diffKey={(s) => s.roomOptions}
                    render={(stay) => (
                      <div>
                        <span className="font-bold text-[#173627] text-[13.5px]">
                          {stay.roomOptions}
                        </span>
                        {stay.roomTiers && stay.roomTiers.length > 0 && (
                          <div className="mt-2 space-y-1">
                            {stay.roomTiers.map((tier) => (
                              <div
                                key={tier.id}
                                className="flex items-center justify-between text-[11.5px] text-body/75 border-b border-[#173627]/5 pb-0.5"
                              >
                                <span>{tier.name}:</span>
                                <span className="font-bold text-[#173627]">
                                  ₹{tier.price.toLocaleString('en-IN')}/mo
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                    comparedStays={comparedStays}
                  />

                  {/* Bathroom type */}
                  <ComparisonRow
                    label="Washroom Setup"
                    sublabel="Ensuite vs Shared"
                    count={count}
                    showDiffOnly={showDiffOnly}
                    diffKey={(s) => s.bathroom || 'Attached'}
                    render={(stay) => (
                      <div className="flex items-center gap-1.5 text-[13px] font-medium text-[#173627]">
                        <Bath size={14} className="text-[#284B3C]" />
                        <span>{stay.bathroom || 'Attached'}</span>
                      </div>
                    )}
                    comparedStays={comparedStays}
                  />
                </div>
              </div>

              {/* ————— SECTION 2: PROXIMITY & COMMUTE TO MRU ————— */}
              <div className="py-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-stencil text-xs text-[#C4713B]">02</span>
                  <h4 className="text-[12.5px] font-extrabold uppercase tracking-wider text-[#173627]">
                    Distance & Commute to Campus
                  </h4>
                  {activePriorities.includes('distance') && (
                    <span className="rounded-full bg-[#284B3C]/10 px-2 py-0.5 text-[10.5px] font-bold text-[#284B3C]">
                      Priority highlighted
                    </span>
                  )}
                </div>

                <div className="divide-y divide-[#173627]/8 rounded-2xl border border-[#173627]/10 bg-white/70 backdrop-blur-sm">
                  {/* Gate Distance */}
                  <ComparisonRow
                    label="Distance to MRU Gate"
                    sublabel="Direct walking path"
                    count={count}
                    highlighted={activePriorities.includes('distance')}
                    showDiffOnly={showDiffOnly}
                    diffKey={(s) => s.distance}
                    render={(stay) => (
                      <div>
                        <div className="flex items-center gap-1.5">
                          <MapPin size={14} className="text-[#C4713B]" />
                          <span className="font-stencil text-lg text-[#173627]">
                            {stay.distance} km
                          </span>
                        </div>
                        {stay.distance === minDistance && count > 1 && (
                          <span className="text-[11px] font-bold text-[#284B3C]">
                            Closest to main gates
                          </span>
                        )}
                      </div>
                    )}
                    comparedStays={comparedStays}
                  />

                  {/* Walk & cycle commute times */}
                  <ComparisonRow
                    label="Estimated Travel Time"
                    sublabel="Walk & cycle times"
                    count={count}
                    showDiffOnly={showDiffOnly}
                    diffKey={(s) => s.commute?.walkMinutes || 5}
                    render={(stay) => (
                      <div className="space-y-1 text-[13px]">
                        <div className="flex items-center gap-1.5 text-[#173627]">
                          <Clock size={13} className="text-[#284B3C]" />
                          <span className="font-bold">{stay.commute?.walkMinutes || 5} min walk</span>
                        </div>
                        <div className="text-[11.5px] text-body/65">
                          ~{stay.commute?.cycleMinutes || 2} min cycle to campus
                        </div>
                      </div>
                    )}
                    comparedStays={comparedStays}
                  />

                  {/* Commute route note */}
                  <ComparisonRow
                    label="Pathway & Security"
                    sublabel="Route characteristics"
                    count={count}
                    showDiffOnly={showDiffOnly}
                    diffKey={(s) => s.commute?.note || ''}
                    render={(stay) => (
                      <p className="text-[12px] leading-relaxed text-body/75">
                        {stay.commute?.note || 'Paved pathway directly connected to MRU Gate.'}
                      </p>
                    )}
                    comparedStays={comparedStays}
                  />
                </div>
              </div>

              {/* ————— SECTION 3: FOOD & DINING ARRANGEMENTS ————— */}
              <div className="py-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-stencil text-xs text-[#C4713B]">03</span>
                  <h4 className="text-[12.5px] font-extrabold uppercase tracking-wider text-[#173627]">
                    Dining & Meal Plans
                  </h4>
                  {activePriorities.includes('food') && (
                    <span className="rounded-full bg-[#284B3C]/10 px-2 py-0.5 text-[10.5px] font-bold text-[#284B3C]">
                      Priority highlighted
                    </span>
                  )}
                </div>

                <div className="divide-y divide-[#173627]/8 rounded-2xl border border-[#173627]/10 bg-white/70 backdrop-blur-sm">
                  {/* Meal Plan */}
                  <ComparisonRow
                    label="Daily Meal Plan"
                    sublabel="Provided dining tier"
                    count={count}
                    highlighted={activePriorities.includes('food')}
                    showDiffOnly={showDiffOnly}
                    diffKey={(s) => s.dining?.plan || s.food}
                    render={(stay) => (
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 font-bold text-[#173627] text-[13.5px]">
                          <UtensilsCrossed size={14} className="text-[#C4713B]" />
                          <span>{stay.dining?.plan || stay.food}</span>
                        </div>
                        {hasFullMeals(stay) && (
                          <span className="inline-block rounded-md bg-[#284B3C]/10 px-2 py-0.5 text-[11px] font-bold text-[#284B3C]">
                            3 meals included daily
                          </span>
                        )}
                      </div>
                    )}
                    comparedStays={comparedStays}
                  />

                  {/* Dining Schedule & Notes */}
                  <ComparisonRow
                    label="Dining Notes"
                    sublabel="Menu details & timings"
                    count={count}
                    showDiffOnly={showDiffOnly}
                    diffKey={(s) => (s.dining?.schedule || '') + (s.dining?.notes || '')}
                    render={(stay) => (
                      <div className="text-[12px] leading-relaxed text-body/75 space-y-1.5">
                        <p>{stay.dining?.schedule || 'Breakfast, Lunch, Dinner available.'}</p>
                        <p className="text-[11.5px] text-body/60 italic">{stay.dining?.notes || 'Vegetarian student mess.'}</p>
                      </div>
                    )}
                    comparedStays={comparedStays}
                  />
                </div>
              </div>

              {/* ————— SECTION 4: ESSENTIAL AMENITIES & UTILITIES ————— */}
              <div className="py-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-stencil text-xs text-[#C4713B]">04</span>
                  <h4 className="text-[12.5px] font-extrabold uppercase tracking-wider text-[#173627]">
                    Essential Amenities & Utilities
                  </h4>
                </div>

                <div className="divide-y divide-[#173627]/8 rounded-2xl border border-[#173627]/10 bg-white/70 backdrop-blur-sm">
                  {/* Wi-Fi */}
                  <ComparisonRow
                    label="Wi-Fi Connection"
                    sublabel="Speed & redundancy"
                    count={count}
                    showDiffOnly={showDiffOnly}
                    diffKey={(s) => s.wifi || 'High-speed fiber Wi-Fi'}
                    render={(stay) => (
                      <div className="flex items-center gap-2 text-[13px] font-medium text-[#173627]">
                        <Wifi size={14} className="text-[#284B3C]" />
                        <span>{stay.wifi || 'High-speed fiber Wi-Fi'}</span>
                      </div>
                    )}
                    comparedStays={comparedStays}
                  />

                  {/* Laundry */}
                  <ComparisonRow
                    label="Laundry Schedule"
                    sublabel="Pickup & washing"
                    count={count}
                    showDiffOnly={showDiffOnly}
                    diffKey={(s) => s.laundry || 'Weekly service'}
                    render={(stay) => (
                      <div className="flex items-center gap-2 text-[13px] font-medium text-[#173627]">
                        <Shirt size={14} className="text-[#284B3C]" />
                        <span>{stay.laundry || 'Weekly service'}</span>
                      </div>
                    )}
                    comparedStays={comparedStays}
                  />

                  {/* Power Backup */}
                  <ComparisonRow
                    label="Power Backup"
                    sublabel="Generator & invertor"
                    count={count}
                    showDiffOnly={showDiffOnly}
                    diffKey={(s) => {
                      return s.inclusions?.find((i) => {
                        const lower = i.toLowerCase()
                        return lower.includes('backup') || lower.includes('generator') || lower.includes('dg')
                      }) || '100% DG generator backup'
                    }}
                    render={(stay) => {
                      const powerText =
                        stay.inclusions?.find((i) => {
                          const lower = i.toLowerCase()
                          return (
                            (lower.includes('backup') && !lower.includes('wi-fi') && !lower.includes('wifi') && !lower.includes('line')) ||
                            lower.includes('generator') ||
                            lower.includes('dg') ||
                            lower.includes('electricity')
                          )
                        }) || '100% DG generator backup'
                      return (
                        <div className="flex items-center gap-2 text-[12.5px] text-[#173627]">
                          <Zap size={13} className="text-[#C4713B] shrink-0" />
                          <span>{powerText}</span>
                        </div>
                      )
                    }}
                    comparedStays={comparedStays}
                  />
                </div>
              </div>

              {/* ————— SECTION 5: WHAT'S INCLUDED IN LISTED FEE ————— */}
              <div className="py-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-stencil text-xs text-[#C4713B]">05</span>
                  <h4 className="text-[12.5px] font-extrabold uppercase tracking-wider text-[#173627]">
                    What's Included in the Listed Fee
                  </h4>
                </div>

                <div className="divide-y divide-[#173627]/8 rounded-2xl border border-[#173627]/10 bg-white/70 backdrop-blur-sm">
                  <ComparisonRow
                    label="Standard Inclusions"
                    sublabel="Covered in rent"
                    count={count}
                    showDiffOnly={showDiffOnly}
                    diffKey={(s) => (s.inclusions || []).slice(0, 4).join(',')}
                    render={(stay) => (
                      <div className="space-y-1.5">
                        {(stay.inclusions && stay.inclusions.length > 0
                          ? stay.inclusions.slice(0, 5)
                          : ['Wi-Fi', 'Housekeeping', 'Water Supply', 'Security']
                        ).map((inc, i) => (
                          <div key={i} className="flex items-start gap-1.5 text-[12px] text-body/80">
                            <Check size={13} className="text-[#284B3C] shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    comparedStays={comparedStays}
                  />
                </div>
              </div>

              {/* ————— SECTION 6: ACCOMMODATION RULES & COMMUNITY ————— */}
              <div className="py-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-stencil text-xs text-[#C4713B]">06</span>
                  <h4 className="text-[12.5px] font-extrabold uppercase tracking-wider text-[#173627]">
                    Accommodation Rules & Timings
                  </h4>
                </div>

                <div className="divide-y divide-[#173627]/8 rounded-2xl border border-[#173627]/10 bg-white/70 backdrop-blur-sm">
                  {/* Curfew */}
                  <ComparisonRow
                    label="Gate Curfew"
                    sublabel="Campus closure hours"
                    count={count}
                    showDiffOnly={showDiffOnly}
                    diffKey={(s) => s.rules?.find((r) => r.toLowerCase().includes('curfew') || r.toLowerCase().includes('gate')) || 'Gate closure: 10:00 PM'}
                    render={(stay) => {
                      const curfewRule = stay.rules?.find((r) => r.toLowerCase().includes('curfew') || r.toLowerCase().includes('gate')) ||
                        'Gate closure: 10:00 PM'
                      return (
                        <div className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#173627]">
                          <ShieldCheck size={14} className="text-[#284B3C]" />
                          <span>{curfewRule}</span>
                        </div>
                      )
                    }}
                    comparedStays={comparedStays}
                  />

                  {/* Visitor policy */}
                  <ComparisonRow
                    label="Visitor Guidelines"
                    sublabel="Guest lounge access"
                    count={count}
                    showDiffOnly={showDiffOnly}
                    diffKey={(s) => s.rules?.find((r) => r.toLowerCase().includes('visitor') || r.toLowerCase().includes('guest')) || 'Day visitors permitted in common lounge until 7:30 PM'}
                    render={(stay) => {
                      const visitorRule = stay.rules?.find((r) => r.toLowerCase().includes('visitor') || r.toLowerCase().includes('guest')) ||
                        'Day visitors permitted in common lounge until 7:30 PM'
                      return (
                        <p className="text-[12px] text-body/75 leading-relaxed">
                          {visitorRule}
                        </p>
                      )
                    }}
                    comparedStays={comparedStays}
                  />

                  {/* Study & Community */}
                  <ComparisonRow
                    label="Study Environment"
                    sublabel="Noise & quiet hours"
                    count={count}
                    showDiffOnly={showDiffOnly}
                    diffKey={(s) => s.rules?.find((r) => r.toLowerCase().includes('quiet') || r.toLowerCase().includes('study')) || 'Quiet hours observed after 10:30 PM'}
                    render={(stay) => {
                      const studyRule = stay.rules?.find((r) => r.toLowerCase().includes('quiet') || r.toLowerCase().includes('study')) ||
                        'Quiet hours observed after 10:30 PM'
                      return (
                        <p className="text-[12px] text-body/75 leading-relaxed">
                          {studyRule}
                        </p>
                      )
                    }}
                    comparedStays={comparedStays}
                  />
                </div>
              </div>

              {/* BOTTOM ACTION BAR */}
              <div
                className="grid gap-5 pt-8 border-t border-[#173627]/15"
                style={{
                  gridTemplateColumns: `200px repeat(${count}, minmax(0, 1fr)) ${
                    count < MAX_COMPARE ? 'minmax(0, 1fr)' : ''
                  }`,
                }}
              >
                <div />
                {comparedStays.map((stay) => (
                  <div key={stay.id} className="space-y-2">
                    <Link
                      to={`/property/${stay.id}`}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#284B3C] py-3 text-[12.5px] font-extrabold uppercase tracking-wider text-[#F7F7F3] shadow-sm transition hover:bg-[#1F3E30]"
                    >
                      <span>View Full Listing</span>
                      <ArrowRight size={14} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleCompare(stay.id)}
                      className="w-full text-center text-[11.5px] font-bold text-body/55 hover:text-red-600 transition"
                    >
                      Remove from comparison
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ————— PROPERTY PICKER MODAL ————— */}
      <AnimatePresence>
        {isPickerOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPickerOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl border border-[#173627]/15 bg-[#F7F7F3] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#173627]/10">
                <div>
                  <h3 className="font-stencil text-2xl text-[#173627]">
                    Add property to compare
                  </h3>
                  <p className="mt-1 text-[13px] text-body/70">
                    Choose up to {MAX_COMPARE} stays to evaluate side by side
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPickerOpen(false)}
                  className="flex size-9 items-center justify-center rounded-full bg-white text-body/60 hover:text-[#173627]"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Saved properties first */}
              {savedAvailableToAdd.length > 0 && (
                <div className="mt-6">
                  <span className="text-[11.5px] font-extrabold uppercase tracking-wider text-[#C4713B]">
                    From your Saved Stays ({savedAvailableToAdd.length})
                  </span>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {savedAvailableToAdd.map((stay) => (
                      <PickerCard
                        key={stay.id}
                        stay={stay}
                        onSelect={() => handleAddStay(stay.id)}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* All other available properties */}
              <div className="mt-6">
                <span className="text-[11.5px] font-extrabold uppercase tracking-wider text-body/60">
                  All Stays Near MRU
                </span>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {availableToAdd.map((stay) => (
                    <PickerCard
                      key={stay.id}
                      stay={stay}
                      onSelect={() => handleAddStay(stay.id)}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      </div>
    </div>
  )
}

interface ComparisonRowProps {
  label: string
  sublabel?: string
  count: number
  highlighted?: boolean
  render: (stay: Stay) => React.ReactNode
  comparedStays: Stay[]
  diffKey?: (stay: Stay) => any
  showDiffOnly?: boolean
}

function ComparisonRow({
  label,
  sublabel,
  count,
  highlighted,
  render,
  comparedStays,
  diffKey,
  showDiffOnly,
}: ComparisonRowProps) {
  if (showDiffOnly && diffKey && count >= 2) {
    const first = diffKey(comparedStays[0])
    const allSame = comparedStays.every((s) => diffKey(s) === first)
    if (allSame) return null
  }

  return (
    <div
      className={`grid items-start gap-5 p-4 sm:p-5 transition-colors ${
        highlighted ? 'bg-[#E3ECE4]/40' : ''
      }`}
      style={{
        gridTemplateColumns: `200px repeat(${count}, minmax(0, 1fr)) ${
          count < MAX_COMPARE ? 'minmax(0, 1fr)' : ''
        }`,
      }}
    >
      {/* Label */}
      <div className="pr-2">
        <span className="text-[13px] font-bold text-[#173627] block">{label}</span>
        {sublabel && <span className="text-[11px] text-body/60 block">{sublabel}</span>}
      </div>

      {/* Property Values */}
      {comparedStays.map((stay) => (
        <div key={stay.id} className="text-[13px]">
          {render(stay)}
        </div>
      ))}

      {/* Empty slot placeholder if < 3 */}
      {count < MAX_COMPARE && (
        <div className="text-[12px] text-body/30 italic">No stay selected</div>
      )}
    </div>
  )
}

function PickerCard({ stay, onSelect }: { stay: Stay; onSelect: () => void }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-[#173627]/10 bg-white p-2.5 transition hover:border-[#173627]/25">
      <div className="size-14 shrink-0 overflow-hidden rounded-xl bg-[#E3ECE4]">
        <img src={stay.image} alt={stay.name} className="h-full w-full object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <h5 className="font-stencil text-[13.5px] text-[#173627] truncate">{stay.name}</h5>
        <p className="text-[11.5px] text-body/65">
          ₹{stay.price.toLocaleString('en-IN')}/mo · {stay.distance} km
        </p>
      </div>
      <button
        type="button"
        onClick={onSelect}
        className="shrink-0 rounded-full bg-[#284B3C] p-2 text-white hover:bg-[#1F3E30] transition"
        title="Add to comparison"
      >
        <Plus size={14} />
      </button>
    </div>
  )
}
