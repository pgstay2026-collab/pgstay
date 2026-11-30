import { useState, useEffect, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  MapPin,
  Heart,
  Share2,
  Check,
  ChevronLeft,
  ChevronRight,
  X,
  Phone,
  Calendar,
  Clock,
  ShieldCheck,
  UtensilsCrossed,
  Wifi,
  Shirt,
  Bath,
  Maximize2,
  ArrowRight,
  Sparkles,
  Footprints,
} from 'lucide-react'
import { type Stay, type RoomTier } from '../../data/stays'
import { useStays } from '../../utils/staysStore'
import { useSavedStays } from '../../utils/savedStays'
import { BrushstrokeAccent } from '../../components/common/BrushstrokeAccent'

export default function PropertyDetailView() {
  const { id } = useParams<{ id: string }>()
  const [stays] = useStays()
  const stay = stays.find((s) => s.id === id) || stays[0]

  const [savedIds, toggleSave] = useSavedStays()
  const isSaved = savedIds.includes(stay.id)

  // Room tier selection
  const [selectedTier, setSelectedTier] = useState<RoomTier>(
    stay.roomTiers[0] || {
      id: 'default',
      name: stay.roomOptions,
      price: stay.price,
      type: 'Standard Room',
      bath: stay.bathroom,
      available: true,
    }
  )

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [activePhotoIdx, setActivePhotoIdx] = useState(0)

  // Contact / Visit Modal state
  const [contactModalOpen, setContactModalOpen] = useState(false)
  const [visitDate, setVisitDate] = useState('')
  const [visitSlot, setVisitSlot] = useState('Afternoon (2:00 PM – 4:00 PM)')
  const [studentPhone, setStudentPhone] = useState('')
  const [inquirySuccess, setInquirySuccess] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)

  const gallery = stay.gallery && stay.gallery.length > 0 ? stay.gallery : [stay.image]

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!lightboxOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowRight') {
        setActivePhotoIdx((prev) => (prev + 1) % gallery.length)
      }
      if (e.key === 'ArrowLeft') {
        setActivePhotoIdx((prev) => (prev - 1 + gallery.length) % gallery.length)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [lightboxOpen, gallery.length])

  const openLightbox = (index: number) => {
    setActivePhotoIdx(index)
    setLightboxOpen(true)
  }

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href)
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2000)
    }
  }

  const handleScheduleVisit = (e: React.FormEvent) => {
    e.preventDefault()
    setInquirySuccess(true)
  }

  return (
    <div className="relative min-h-[calc(100vh-76px)] bg-[#F7F7F3] text-[#202722] selection:bg-[#E8EFE8] selection:text-[#284B3C]">
      {/* Visual Signature: Painterly subtle wash in top right */}
      <div className="absolute top-0 right-0 w-[450px] h-[300px] pointer-events-none opacity-30 z-0">
        <BrushstrokeAccent variant="wash" color="sage" className="w-full h-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 pt-6 pb-24 lg:pt-8">
        
        {/* ————— 1. TOP BAR & PROPERTY HEADER ————— */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <Link
              to="/explore"
              className="group inline-flex items-center gap-2 rounded-full border border-[#F0EBE2] bg-white px-4 py-2 text-xs font-bold text-[#202722] transition-all hover:border-[#284B3C] shadow-xs"
            >
              <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
              <span>Back to Explore Stays</span>
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share property link"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F0EBE2] bg-white px-3.5 py-1.5 text-xs font-bold text-[#202722] shadow-xs hover:border-[#284B3C]/30"
              >
                <Share2 size={13} />
                <span className="hidden sm:inline">{copiedLink ? 'Link Copied' : 'Share'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleSave(stay.id)}
                aria-label={isSaved ? 'Remove from saved' : 'Save to shortlist'}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold transition-all shadow-xs ${
                  isSaved
                    ? 'border-[#D97757] bg-[#D97757] text-white'
                    : 'border-[#F0EBE2] bg-white text-[#202722] hover:border-[#284B3C]/30'
                }`}
              >
                <Heart size={14} className={isSaved ? 'fill-white' : ''} />
                <span>{isSaved ? 'Saved' : 'Shortlist'}</span>
              </button>
            </div>
          </div>

          {/* Title & Classification Hierarchy */}
          <div className="mt-2">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-widest">
              <span className="text-[#284B3C]">
                {stay.type} • {stay.gender}
              </span>
              <span className="text-[#727A73]/40">•</span>
              <span className="text-[#727A73]">{stay.area}</span>
              <span className="text-[#727A73]/40">•</span>
              <span className="inline-flex items-center gap-1 text-[#284B3C]">
                <Footprints size={12} className="text-[#D97757]" />
                {stay.distance} km from MRU Main Gate ({stay.commute.walkMinutes} min walk)
              </span>
            </div>

            <h1 className="mt-2 font-['Allerta_Stencil',sans-serif] text-3xl tracking-tight text-[#202722] sm:text-4xl lg:text-[3.2rem] lg:leading-[1.1]">
              {stay.name}
            </h1>
          </div>
        </div>

        {/* ————— 2. PHOTO GALLERY (Editorial Mosaic) ————— */}
        <section aria-label="Property gallery" className="mt-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-4 lg:gap-5">
            {/* Main Hero Photo (Left / 8 cols) */}
            <div
              onClick={() => openLightbox(0)}
              className="group relative aspect-[16/11] w-full cursor-pointer overflow-hidden rounded-3xl bg-[#E8EFE8] sm:col-span-7 lg:col-span-8 border border-[#F0EBE2] shadow-sm"
            >
              <img
                src={gallery[0]}
                alt={`${stay.name} primary photo`}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black/50 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                <Maximize2 size={13} />
                <span>Tap to enlarge photo</span>
              </div>
            </div>

            {/* Secondary Stack (Right / 4 cols) */}
            <div className="grid grid-cols-2 gap-4 sm:col-span-5 sm:flex sm:flex-col lg:col-span-4">
              {gallery.slice(1, 3).map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => openLightbox(idx + 1)}
                  className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-3xl bg-[#E8EFE8] sm:aspect-auto sm:flex-1 border border-[#F0EBE2] shadow-sm"
                >
                  <img
                    src={img}
                    alt={`${stay.name} gallery image ${idx + 2}`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  {idx === 1 && gallery.length > 3 && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-colors group-hover:bg-black/50">
                      <span className="rounded-full bg-white/95 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#202722] shadow-sm">
                        +{gallery.length - 3} more photos
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ————— 3. EDITORIAL TWO-COLUMN LAYOUT ————— */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          
          {/* ————— LEFT MAIN AREA (8 COLS) ————— */}
          <div className="space-y-10 lg:col-span-8">
            
            {/* Key Metrics Strip */}
            <div className="grid grid-cols-2 gap-4 border-y border-[#F0EBE2] py-5 sm:grid-cols-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#727A73]">Campus Distance</p>
                <p className="mt-1 text-sm font-bold text-[#202722]">{stay.commute.walkMinutes} min walk</p>
                <p className="text-[11px] text-[#727A73]">{stay.distance} km to gate</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#727A73]">Meals Included</p>
                <p className="mt-1 text-sm font-bold text-[#202722]">{stay.food}</p>
                <p className="text-[11px] text-[#727A73]">Mess on premises</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#727A73]">High-Speed Wi-Fi</p>
                <p className="mt-1 text-sm font-bold text-[#202722]">{stay.wifi.split(' ')[0]} Fiber</p>
                <p className="text-[11px] text-[#727A73]">Exam-ready speed</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#727A73]">Bathroom</p>
                <p className="mt-1 text-sm font-bold text-[#202722]">{stay.bathroom}</p>
                <p className="text-[11px] text-[#727A73]">Hot water geyser</p>
              </div>
            </div>

            {/* About Property */}
            <div>
              <h2 className="font-['Allerta_Stencil',sans-serif] text-2xl text-[#202722]">
                About the property
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#727A73] sm:text-base sm:leading-8 font-normal">
                {stay.description}
              </p>
            </div>

            {/* Available Room Tiers (Interactive Selection) */}
            <div>
              <div className="flex items-baseline justify-between mb-4">
                <h2 className="font-['Allerta_Stencil',sans-serif] text-2xl text-[#202722]">
                  Select your room type
                </h2>
                <span className="text-xs font-semibold text-[#727A73]">Tap to calibrate pricing</span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {stay.roomTiers.map((tier) => {
                  const isSelected = selectedTier.id === tier.id
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTier(tier)}
                      className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                        isSelected
                          ? 'border-[#284B3C] bg-[#E8EFE8]/70 shadow-xs'
                          : 'border-[#F0EBE2] bg-white hover:border-[#284B3C]/30'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#D97757]">
                            {tier.type}
                          </span>
                          {isSelected && (
                            <span className="flex size-5 items-center justify-center rounded-full bg-[#284B3C] text-white">
                              <Check size={12} strokeWidth={3} />
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm font-bold text-[#202722]">{tier.name}</p>
                        <p className="mt-0.5 text-xs text-[#727A73]">{tier.bath}</p>
                      </div>

                      <div className="mt-4 border-t border-[#F0EBE2] pt-3">
                        <span className="font-['Allerta_Stencil',sans-serif] text-xl text-[#202722]">
                          ₹{tier.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs font-semibold text-[#727A73]"> / mo</span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Community & Vibe Badge */}
            <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#E8EFE8]/70 border border-[#284B3C]/15 text-xs text-[#202722]">
              <Sparkles className="size-4 text-[#284B3C] shrink-0" />
              <span>
                <strong>Student Culture:</strong> Predominantly MRU Engineering, Law & Design students • Verified quiet study hours
              </span>
            </div>

            {/* Inclusions & Living Amenities (Grouped into Experiential Clusters) */}
            <div className="space-y-4">
              <div>
                <h2 className="font-['Allerta_Stencil',sans-serif] text-2xl text-[#202722]">
                  Living standards & facilities
                </h2>
                <p className="mt-1 text-xs text-[#727A73]">
                  Zero broker markup. Direct university accommodation terms with electricity and Wi-Fi included.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
                {/* Academic & Connectivity */}
                <div className="p-4 rounded-2xl bg-white border border-[#F0EBE2] shadow-xs space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#284B3C]">
                    <Wifi size={14} />
                    <span>Study & Wi-Fi</span>
                  </div>
                  <p className="text-xs font-bold text-[#202722]">{stay.wifi}</p>
                  <p className="text-[11px] text-[#727A73] leading-relaxed">High-throughput connection, study desk space, power backup.</p>
                </div>

                {/* Daily Mess & Food */}
                <div className="p-4 rounded-2xl bg-white border border-[#F0EBE2] shadow-xs space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#D97757]">
                    <UtensilsCrossed size={14} />
                    <span>Daily Mess Plan</span>
                  </div>
                  <p className="text-xs font-bold text-[#202722]">{stay.dining.plan}</p>
                  <p className="text-[11px] text-[#727A73] leading-relaxed">{stay.dining.schedule}</p>
                </div>

                {/* Housekeeping & Bath */}
                <div className="p-4 rounded-2xl bg-white border border-[#F0EBE2] shadow-xs space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#284B3C]">
                    <Shirt size={14} />
                    <span>Comfort & Care</span>
                  </div>
                  <p className="text-xs font-bold text-[#202722]">{stay.laundry}</p>
                  <p className="text-[11px] text-[#727A73] leading-relaxed">{stay.bathroom} • Daily room cleaning</p>
                </div>
              </div>

              {/* Inclusions Checklist */}
              <ul className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
                {stay.inclusions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs font-semibold text-[#202722]">
                    <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#E8EFE8] text-[#284B3C]">
                      <Check size={11} strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Illustrated Commute Route Infographic */}
            <div className="rounded-3xl border border-[#F0EBE2] bg-white p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-[#284B3C] uppercase tracking-wider">
                  <Footprints size={14} className="text-[#D97757]" />
                  <span>Verified Commute Route to Campus</span>
                </div>
                <span className="text-xs font-bold text-[#202722] bg-[#E8EFE8] px-2.5 py-0.5 rounded-full">
                  {stay.distance} km total
                </span>
              </div>

              {/* Step Path */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
                <div className="p-3 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2]">
                  <span className="text-[10px] font-bold text-[#D97757] uppercase tracking-wider block mb-0.5">Origin</span>
                  <p className="font-bold text-[#202722]">MRU Main Gate</p>
                  <p className="text-[11px] text-[#727A73]">Gate security & transit stop</p>
                </div>

                <div className="p-3 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2]">
                  <span className="text-[10px] font-bold text-[#284B3C] uppercase tracking-wider block mb-0.5">Corridor</span>
                  <p className="font-bold text-[#202722]">Paved Pedestrian Route</p>
                  <p className="text-[11px] text-[#727A73]">Street lights & active security patrol</p>
                </div>

                <div className="p-3 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2]">
                  <span className="text-[10px] font-bold text-[#284B3C] uppercase tracking-wider block mb-0.5">Arrival</span>
                  <p className="font-bold text-[#202722]">{stay.name}</p>
                  <p className="text-[11px] text-[#727A73]">~{stay.commute.walkMinutes} min walk ({stay.commute.cycleMinutes} min cycle)</p>
                </div>
              </div>

              <p className="text-xs text-[#727A73] italic">
                Caretaker Note: {stay.commute.note}
              </p>
            </div>

            {/* Dining & Meal Schedule Details */}
            <div>
              <h2 className="font-['Allerta_Stencil',sans-serif] text-2xl text-[#202722]">
                Dining & meal schedule
              </h2>
              <div className="mt-4 rounded-3xl border border-[#F0EBE2] bg-white p-6 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D97757]">
                  <UtensilsCrossed size={14} />
                  <span>{stay.dining.plan}</span>
                </div>
                <p className="mt-2 text-sm font-bold text-[#202722]">
                  {stay.dining.schedule}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#727A73]">
                  {stay.dining.notes}
                </p>
              </div>
            </div>

            {/* House Rules */}
            <div>
              <h2 className="font-['Allerta_Stencil',sans-serif] text-2xl text-[#202722]">
                Community guidelines & rules
              </h2>
              <ul className="mt-4 space-y-2.5 border-t border-[#F0EBE2] pt-4">
                {stay.rules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs font-medium text-[#202722]">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#D97757]" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* ————— RIGHT SUPPORTING AREA (4 COLS / STICKY DESKTOP) ————— */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              
              {/* Primary Pricing Card */}
              <div className="overflow-hidden rounded-3xl border border-[#F0EBE2] bg-white p-7 shadow-[0_8px_30px_-12px_rgba(32,39,34,0.08)]">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#727A73]">
                    Selected Room · {selectedTier.name}
                  </span>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="font-['Allerta_Stencil',sans-serif] text-3xl text-[#202722] sm:text-4xl">
                      ₹{selectedTier.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs font-semibold text-[#727A73]">/ month</span>
                  </div>
                </div>

                {/* Direct Price Guarantee */}
                <div className="mt-4 flex items-center gap-2 border-t border-[#F0EBE2] pt-4 text-xs font-semibold text-[#202722]">
                  <ShieldCheck size={16} className="text-[#284B3C]" />
                  <span>Zero Broker Commission • Direct Caretaker Price</span>
                </div>

                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={() => setContactModalOpen(true)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#284B3C] py-3.5 px-6 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[#203D32] transition-colors"
                  >
                    <Phone size={14} />
                    <span>Contact Property</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setContactModalOpen(true)}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#F0EBE2] bg-white py-3.5 px-6 text-xs font-bold text-[#202722] hover:border-[#284B3C] hover:bg-[#F7F7F3] transition-all"
                  >
                    <Calendar size={14} />
                    <span>Schedule Free Visit</span>
                  </button>
                </div>

                <p className="mt-4 text-center text-[11px] text-[#727A73]">
                  Direct student booking with no middlemen.
                </p>
              </div>

              {/* Property Manager Card */}
              <div className="rounded-3xl border border-[#F0EBE2] bg-white p-6 shadow-xs">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#727A73]">
                  On-Site Caretaker
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-[#202722]">{stay.manager.name}</p>
                    <p className="text-xs text-[#727A73]">{stay.manager.hours}</p>
                  </div>
                  <a
                    href={`tel:${stay.manager.phone.replace(/\s+/g, '')}`}
                    className="inline-flex size-10 items-center justify-center rounded-full bg-[#E8EFE8] text-[#284B3C] transition-transform hover:scale-105"
                    aria-label={`Call ${stay.manager.name}`}
                  >
                    <Phone size={16} />
                  </a>
                </div>
              </div>

            </div>
          </aside>
        </div>

        {/* ————— MOBILE STICKY CONTACT BAR ————— */}
        <div className="fixed inset-x-0 bottom-16 z-30 flex items-center justify-between border-t border-[#F0EBE2] bg-white/95 px-5 py-3 backdrop-blur-md shadow-[0_-4px_20px_rgba(0,0,0,0.06)] lg:hidden">
          <div>
            <span className="font-['Allerta_Stencil',sans-serif] text-2xl text-[#202722]">
              ₹{selectedTier.price.toLocaleString('en-IN')}
            </span>
            <span className="text-xs font-semibold text-[#727A73]"> / mo</span>
            <p className="text-[10px] font-bold text-[#D97757] uppercase">{selectedTier.name}</p>
          </div>

          <button
            type="button"
            onClick={() => setContactModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#284B3C] py-2.5 px-5 text-xs font-bold uppercase tracking-wider text-white shadow-sm"
          >
            <Phone size={13} />
            <span>Contact</span>
          </button>
        </div>

        {/* ————— 4. FULL-SCREEN LIGHTBOX MODAL ————— */}
        <AnimatePresence>
          {lightboxOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex flex-col justify-between bg-black/90 p-4 backdrop-blur-xl sm:p-8"
            >
              <div className="flex items-center justify-between text-white">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#D97757]">
                    {stay.name}
                  </p>
                  <p className="text-[11px] text-white/70">
                    Photograph {activePhotoIdx + 1} of {gallery.length}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close gallery"
                  className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="relative my-auto flex max-h-[75vh] w-full items-center justify-center">
                <button
                  type="button"
                  onClick={() => setActivePhotoIdx((prev) => (prev - 1 + gallery.length) % gallery.length)}
                  aria-label="Previous photograph"
                  className="absolute left-2 z-10 flex size-11 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md hover:bg-black/60 sm:left-4"
                >
                  <ChevronLeft size={22} />
                </button>

                <motion.img
                  key={activePhotoIdx}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  src={gallery[activePhotoIdx]}
                  alt={`${stay.name} photo ${activePhotoIdx + 1}`}
                  className="max-h-[75vh] max-w-full rounded-2xl object-contain shadow-2xl"
                />

                <button
                  type="button"
                  onClick={() => setActivePhotoIdx((prev) => (prev + 1) % gallery.length)}
                  aria-label="Next photograph"
                  className="absolute right-2 z-10 flex size-11 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md hover:bg-black/60 sm:right-4"
                >
                  <ChevronRight size={22} />
                </button>
              </div>

              {/* Thumbnails */}
              <div className="mx-auto flex max-w-lg items-center gap-2 overflow-x-auto py-2">
                {gallery.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`relative size-14 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                      idx === activePhotoIdx ? 'border-[#D97757] scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ————— 5. CONTACT / SCHEDULE VISIT MODAL ————— */}
        <AnimatePresence>
          {contactModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setContactModalOpen(false)}
                className="fixed inset-0 bg-black/40 backdrop-blur-xs"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="relative z-10 w-full max-w-md rounded-3xl border border-[#F0EBE2] bg-white p-7 shadow-2xl"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#D97757]">
                      Connect with Caretaker
                    </span>
                    <h3 className="font-['Allerta_Stencil',sans-serif] text-xl text-[#202722]">
                      {stay.name}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setContactModalOpen(false)}
                    className="flex size-8 items-center justify-center rounded-full bg-[#F7F7F3] text-[#727A73] hover:text-[#202722]"
                  >
                    <X size={16} />
                  </button>
                </div>

                {!inquirySuccess ? (
                  <form onSubmit={handleScheduleVisit} className="mt-5 space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                        Preferred Visit Date
                      </label>
                      <input
                        type="date"
                        required
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                        Time Slot
                      </label>
                      <select
                        value={visitSlot}
                        onChange={(e) => setVisitSlot(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C]"
                      >
                        <option>Morning (10:00 AM – 12:00 PM)</option>
                        <option>Afternoon (2:00 PM – 4:00 PM)</option>
                        <option>Evening (5:00 PM – 7:00 PM)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#727A73] mb-1">
                        Your WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98000 00000"
                        value={studentPhone}
                        onChange={(e) => setStudentPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs font-medium text-[#202722] focus:outline-none focus:border-[#284B3C]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-full bg-[#284B3C] text-xs font-bold uppercase tracking-wider text-white hover:bg-[#203D32] transition-colors shadow-sm"
                    >
                      Confirm Free Visit
                    </button>
                  </form>
                ) : (
                  <div className="mt-6 py-6 text-center">
                    <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#E8EFE8] text-[#284B3C]">
                      <Check size={22} strokeWidth={2.5} />
                    </div>
                    <h4 className="mt-3 font-['Allerta_Stencil',sans-serif] text-lg text-[#202722]">
                      Visit Request Sent!
                    </h4>
                    <p className="mt-1 text-xs text-[#727A73] leading-relaxed">
                      {stay.manager.name} has been notified and will message you on WhatsApp to confirm directions.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setContactModalOpen(false)
                        setInquirySuccess(false)
                      }}
                      className="mt-5 px-6 py-2 rounded-full bg-[#284B3C] text-xs font-bold text-white"
                    >
                      Done
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  )
}
