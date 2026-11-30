import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MapPin,
  ArrowRight,
  Scale,
  Check,
  UtensilsCrossed,
  Wifi,
  Trash2,
  ExternalLink,
  Sparkles,
  Footprints,
  Calendar,
  Clock,
  Navigation,
  Share2,
  Copy,
  ChevronDown,
  ChevronUp,
  MessageCircle,
} from 'lucide-react'
import { type Stay } from '../../data/stays'
import { useStays } from '../../utils/staysStore'
import { useSavedStays } from '../../utils/savedStays'
import { useComparedStays, MAX_COMPARE } from '../../utils/compareStays'
import { BrushstrokeAccent } from '../../components/common/BrushstrokeAccent'
import ContactModal from '../../components/ContactModal'

export default function SavedView() {
  const navigate = useNavigate()
  const [stays] = useStays()
  const [savedIds, toggleSave] = useSavedStays()
  const [, , setComparedStays] = useComparedStays()

  // Local selection for comparison within this screen
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>([])
  const [isItineraryOpen, setIsItineraryOpen] = useState(false)
  const [copiedSchedule, setCopiedSchedule] = useState(false)
  const [activeContactStay, setActiveContactStay] = useState<Stay | null>(null)

  const savedStays = stays.filter((s) => savedIds.includes(s.id))

  // Sort stays by distance from MRU Gate 1 for the visit itinerary
  const itineraryStays = [...savedStays].sort((a, b) => a.distance - b.distance)

  const handleToggleCompareSelection = (id: string) => {
    setSelectedForCompare((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id)
      }
      if (prev.length >= MAX_COMPARE) {
        return [...prev.slice(1), id]
      }
      return [...prev, id]
    })
  }

  const handleLaunchComparison = () => {
    if (selectedForCompare.length < 2) return
    setComparedStays(selectedForCompare)
    navigate('/compare')
  }

  const copyItineraryToClipboard = () => {
    if (itineraryStays.length === 0) return
    const lines = [
      `🏛️ YAHIN Campus Visit Itinerary (MRU Hyderabad)`,
      `Starting point: MRU Main Gate 1 at 10:00 AM`,
      ...itineraryStays.map((s, idx) => {
        const time = idx === 0 ? '10:15 AM' : idx === 1 ? '11:15 AM' : idx === 2 ? '12:15 PM' : '01:15 PM'
        return `• ${time}: ${s.name} (${s.distance} km from gate, ~₹${s.price.toLocaleString('en-IN')}/mo) - ${s.roomOptions}`
      }),
      `\nPlanned with YAHIN Student Accommodations`,
    ]
    navigator.clipboard.writeText(lines.join('\n'))
    setCopiedSchedule(true)
    setTimeout(() => setCopiedSchedule(false), 2500)
  }

  return (
    <div className="relative min-h-[calc(100vh-76px)] bg-[#F7F7F3] text-[#202722] selection:bg-[#E8EFE8] selection:text-[#284B3C]">
      {/* Visual Signature: Painterly ambient watercolor wash */}
      <div className="absolute top-0 right-0 w-[450px] h-[300px] pointer-events-none opacity-35 z-0">
        <BrushstrokeAccent variant="wash" color="sage" className="w-full h-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 pt-8 pb-24 lg:pt-12">
        {/* ————— PAGE INTRODUCTION ————— */}
        <header className="flex flex-col justify-between gap-6 md:flex-row md:items-end border-b border-[#F0EBE2] pb-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8EFE8] text-[#284B3C] text-[11px] font-bold tracking-widest uppercase mb-3">
              <Sparkles className="size-3 text-[#284B3C]" />
              <span>Curated Shortlist</span>
            </div>

            <h1 className="font-['Allerta_Stencil',sans-serif] text-3xl sm:text-4xl lg:text-[2.85rem] tracking-tight text-[#202722] leading-[1.12]">
              Places Worth{' '}
              <span className="relative inline-block text-[#284B3C]">
                Remembering.
                <BrushstrokeAccent
                  variant="underline"
                  color="coral"
                  className="absolute -bottom-2 left-0 w-full h-3.5"
                />
              </span>
            </h1>

            <p className="mt-3 text-sm sm:text-base text-[#727A73] font-normal leading-relaxed">
              Your bookmarked campus accommodations.{' '}
              {savedStays.length > 0 && (
                <span className="text-xs font-semibold text-[#202722]">
                  ({savedStays.length} {savedStays.length === 1 ? 'stay' : 'stays'} saved)
                </span>
              )}
            </p>
          </div>

          {/* Action Bar when stays are present */}
          {savedStays.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Plan Itinerary Toggle */}
              <button
                type="button"
                onClick={() => setIsItineraryOpen(!isItineraryOpen)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all shadow-xs ${
                  isItineraryOpen
                    ? 'border-[#284B3C] bg-[#284B3C] text-white'
                    : 'border-[#F0EBE2] bg-white text-[#202722] hover:border-[#284B3C]/40'
                }`}
              >
                <Calendar size={13} className={isItineraryOpen ? 'text-white' : 'text-[#284B3C]'} />
                <span>Plan Saturday Visit Route</span>
                {isItineraryOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              </button>

              {savedStays.length >= 2 && selectedForCompare.length < 2 && (
                <button
                  type="button"
                  onClick={() => {
                    const toSelect = savedStays.slice(0, MAX_COMPARE).map((s) => s.id)
                    setSelectedForCompare(toSelect)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F0EBE2] bg-white px-4 py-2 text-xs font-bold text-[#202722] shadow-xs hover:border-[#284B3C]/30 transition-all"
                >
                  <Scale size={13} className="text-[#284B3C]" />
                  <span>Select all to compare</span>
                </button>
              )}

              {selectedForCompare.length >= 2 && (
                <button
                  type="button"
                  onClick={handleLaunchComparison}
                  className="inline-flex items-center gap-2 rounded-full bg-[#284B3C] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-[#203D32] transition-colors"
                >
                  <Scale size={14} />
                  <span>Compare Selected ({selectedForCompare.length})</span>
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          )}
        </header>

        {/* ————— CAMPUS VISIT ITINERARY PLANNER (When toggled) ————— */}
        <AnimatePresence>
          {isItineraryOpen && savedStays.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden mt-6"
            >
              <div className="rounded-3xl border border-[#284B3C]/20 bg-[#E8EFE8]/40 p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#284B3C]/10">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#284B3C] border border-[#284B3C]/15 mb-2">
                      <Navigation size={12} className="text-[#D97757]" />
                      <span>Optimized Walking Sequence</span>
                    </div>
                    <h3 className="font-['Allerta_Stencil',sans-serif] text-xl sm:text-2xl text-[#202722]">
                      Saturday Inspection Circuit
                    </h3>
                    <p className="text-xs text-[#727A73] mt-1">
                      Start at MRU Gate 1 and visit {itineraryStays.length} saved accommodations in geographic order with minimal back-and-forth walking.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={copyItineraryToClipboard}
                    className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-white border border-[#284B3C]/20 px-4 py-2 text-xs font-bold text-[#284B3C] hover:bg-[#284B3C] hover:text-white transition-all shadow-xs"
                  >
                    {copiedSchedule ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
                    <span>{copiedSchedule ? 'Copied to Clipboard!' : 'Copy Route to WhatsApp'}</span>
                  </button>
                </div>

                {/* Stepped Route Timeline */}
                <div className="mt-6 relative">
                  {/* Origin */}
                  <div className="flex items-start gap-4">
                    <div className="flex size-9 items-center justify-center rounded-full bg-[#284B3C] text-white font-bold text-xs shrink-0 shadow-xs">
                      MRU
                    </div>
                    <div className="pt-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-[#202722]">MRU Main Gate 1 (Origin)</span>
                        <span className="text-[11px] font-bold text-[#D97757]">10:00 AM</span>
                      </div>
                      <p className="text-[11.5px] text-[#727A73]">Meet at campus entrance; begin walking tour.</p>
                    </div>
                  </div>

                  {/* Destination stops */}
                  <div className="ml-4 pl-4 border-l-2 border-dashed border-[#284B3C]/30 my-2 space-y-6 pt-3 pb-2">
                    {itineraryStays.map((stay, idx) => {
                      const time = idx === 0 ? '10:15 AM' : idx === 1 ? '11:15 AM' : idx === 2 ? '12:15 PM' : '01:15 PM'
                      const walkMins = Math.round(stay.distance * 12)

                      return (
                        <div key={stay.id} className="relative flex items-start gap-4 bg-white rounded-2xl p-4 border border-[#F0EBE2] shadow-xs">
                          <img
                            src={stay.image}
                            alt={stay.name}
                            className="size-16 rounded-xl object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-['Allerta_Stencil',sans-serif] text-base text-[#202722]">
                                {idx + 1}. {stay.name}
                              </span>
                              <span className="text-xs font-bold text-[#D97757] bg-[#D97757]/10 px-2 py-0.5 rounded-full">
                                {time}
                              </span>
                            </div>
                            <p className="text-xs text-[#727A73] mt-0.5">
                              {stay.distance} km from gate (~{walkMins} min walk) • Starting at ₹{stay.price.toLocaleString('en-IN')}/mo
                            </p>
                            <div className="mt-2.5 flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setActiveContactStay(stay)}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#284B3C] px-3 py-1 text-[11px] font-bold text-white hover:bg-[#203D32] transition"
                              >
                                <MessageCircle size={12} />
                                <span>Get Visit Pass</span>
                              </button>
                              <Link
                                to={`/property/${stay.id}`}
                                className="text-[11px] font-bold text-[#727A73] hover:text-[#284B3C] transition"
                              >
                                View full details →
                              </Link>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ————— SHORTLIST CONTENT / EMPTY STATE ————— */}
        {savedStays.length === 0 ? (
          /* Brand-consistent editorial empty state */
          <div className="my-14 flex flex-col items-center justify-center text-center p-8 bg-white rounded-3xl border border-[#F0EBE2] shadow-xs">
            <div className="relative mx-auto w-32 sm:w-36 mb-2">
              <img
                src="/images/door-illustration.png"
                alt="Warm welcoming door illustration"
                className="w-full opacity-90 drop-shadow-[0_8px_20px_rgba(40,75,60,0.1)]"
              />
            </div>

            <h2 className="mt-4 font-['Allerta_Stencil',sans-serif] text-2xl text-[#202722]">
              Your shortlist is quiet.
            </h2>

            <p className="mt-2 max-w-md text-xs sm:text-sm leading-relaxed text-[#727A73]">
              While exploring stays near MRU campus, tap the bookmark icon on any stay to curate your shortlist for visits and side-by-side comparison.
            </p>

            <Link
              to="/explore"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#284B3C] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[#203D32] transition-colors"
            >
              <span>Explore Accommodations</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          /* Photography-first Editorial Shortlist */
          <div className="mt-10 space-y-6">
            <AnimatePresence>
              {savedStays.map((stay) => {
                const isSelectedForCompare = selectedForCompare.includes(stay.id)
                const approxWalkMins = Math.round(stay.distance * 12)

                return (
                  <motion.article
                    key={stay.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#F0EBE2] bg-white p-5 transition-all duration-300 hover:border-[#284B3C]/30 shadow-xs md:flex-row md:items-center md:gap-8"
                  >
                    {/* Property Photograph */}
                    <div className="relative aspect-[16/11] w-full shrink-0 overflow-hidden rounded-2xl bg-[#E8EFE8] md:h-48 md:w-72 lg:h-52 lg:w-80">
                      <img
                        src={stay.image}
                        alt={stay.name}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />

                      {/* Distance Pill */}
                      <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-bold text-[#202722] backdrop-blur-md">
                        <Footprints size={11} className="text-[#D97757]" />
                        <span>~{approxWalkMins} min walk ({stay.distance} km)</span>
                      </div>
                    </div>

                    {/* Editorial Details */}
                    <div className="mt-4 flex flex-1 flex-col justify-between pt-1 md:mt-0">
                      <div>
                        {/* Top Meta */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#284B3C]">
                            {stay.type} • {stay.gender}
                          </span>
                          <span className="text-xs font-semibold text-[#727A73]">
                            {stay.area}
                          </span>
                        </div>

                        {/* Title */}
                        <Link to={`/property/${stay.id}`} className="mt-1 block">
                          <h2 className="font-['Allerta_Stencil',sans-serif] text-2xl text-[#202722] transition-colors group-hover:text-[#284B3C]">
                            {stay.name}
                          </h2>
                        </Link>

                        {/* Room & Meal Details */}
                        <p className="mt-2 text-xs font-semibold text-[#202722]">
                          {stay.roomOptions}
                        </p>
                        <p className="mt-1 text-xs text-[#727A73]">
                          {stay.food} • {stay.wifi.split(' ')[0]} Wi-Fi • {stay.bathroom} bath
                        </p>
                      </div>

                      {/* Bottom Pricing & Controls Row */}
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0EBE2] pt-4">
                        {/* Monthly Fee */}
                        <div>
                          <span className="font-['Allerta_Stencil',sans-serif] text-2xl text-[#202722]">
                            ₹{stay.price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs font-semibold text-[#727A73]"> / mo</span>
                        </div>

                        {/* Action Controls */}
                        <div className="flex items-center gap-2.5">
                          {/* Schedule Visit */}
                          <button
                            type="button"
                            onClick={() => setActiveContactStay(stay)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#284B3C]/20 bg-[#E8EFE8] px-3.5 py-1.5 text-xs font-bold text-[#284B3C] hover:bg-[#284B3C] hover:text-white transition-all"
                          >
                            <Calendar size={13} />
                            <span>Visit Pass</span>
                          </button>

                          {/* Compare Checkbox Button */}
                          <button
                            type="button"
                            onClick={() => handleToggleCompareSelection(stay.id)}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-all ${
                              isSelectedForCompare
                                ? 'border-[#284B3C] bg-[#E8EFE8] text-[#284B3C]'
                                : 'border-[#F0EBE2] bg-white text-[#727A73] hover:border-[#284B3C]/30'
                            }`}
                          >
                            <Scale size={13} className={isSelectedForCompare ? 'text-[#284B3C]' : 'text-[#727A73]'} />
                            <span>{isSelectedForCompare ? 'Selected' : 'Compare'}</span>
                          </button>

                          {/* Remove from Saved */}
                          <button
                            type="button"
                            onClick={() => toggleSave(stay.id)}
                            aria-label={`Remove ${stay.name} from saved`}
                            className="flex size-8 items-center justify-center rounded-full border border-[#F0EBE2] bg-white text-[#727A73] hover:text-red-600 hover:border-red-200 transition-colors"
                          >
                            <Trash2 size={13} />
                          </button>

                          <Link
                            to={`/property/${stay.id}`}
                            className="inline-flex items-center gap-1 rounded-full bg-[#284B3C] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#203D32] transition-colors"
                          >
                            <span>View</span>
                            <ArrowRight size={13} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                )
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Concierge Visit Pass Modal */}
      {activeContactStay && (
        <ContactModal stay={activeContactStay} onClose={() => setActiveContactStay(null)} />
      )}
    </div>
  )
}
