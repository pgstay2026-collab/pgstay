import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useParams, Link, useNavigate } from 'react-router-dom'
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
  Navigation,
  Zap,
  Cctv,
  Bike,
  Lock,
} from 'lucide-react'
import { type RoomTier } from '../../data/stays'
import { useStays } from '../../utils/staysStore'
import { useSavedStays } from '../../utils/savedStays'
import { useAuthSession } from '../../utils/authSession'
import {
  buildGoogleMapsDirectionsUrl,
  MRU_DEFAULT_COORDS,
  requestUserLocation,
} from '../../utils/geoLocation'
import { BrushstrokeAccent } from '../../components/common/BrushstrokeAccent'
import { AuthGateOverlay } from '../../components/common/AuthGateOverlay'

export default function PropertyDetailView() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [stays] = useStays()
  const foundStay = stays.find((s) => s.id === id)
  const stay = foundStay || stays[0]

  const [savedIds, toggleSave] = useSavedStays()
  const isSaved = savedIds.includes(stay.id)
  const { isAuthenticated } = useAuthSession()
  const [loginPromptOpen, setLoginPromptOpen] = useState(false)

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
    if (!isAuthenticated && index > 0) {
      setLoginPromptOpen(true)
      return
    }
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

  const handleGetDirections = async () => {
    if (!isAuthenticated) {
      setLoginPromptOpen(true)
      return
    }
    const geo = await requestUserLocation()
    const dest = stay.coordinates ?? MRU_DEFAULT_COORDS
    const url = buildGoogleMapsDirectionsUrl(geo.coords, dest, 'walking')
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleContactProperty = () => {
    if (!isAuthenticated) {
      setLoginPromptOpen(true)
      return
    }
    setContactModalOpen(true)
  }

  if (!foundStay) {
    return (
      <div className="flex min-h-[calc(100vh-76px)] flex-col items-center justify-center bg-[#F7F7F3] px-5 text-center text-[#1C2E24]">
        <div className="max-w-md rounded-3xl border border-[#DCE5DD] bg-white p-8 shadow-xs">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#C4713B]">
            Stay Not Found
          </p>
          <h1 className="mt-2.5 text-2xl font-extrabold">
            We couldn&apos;t find this property
          </h1>
          <p className="mt-2 text-sm text-[#5C6A62]">
            It may have been archived or the link is incorrect. Browse all verified stays near MRU instead.
          </p>
          <Link
            to="/explore"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#223D2F] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#192F24]"
          >
            <ArrowLeft size={14} />
            <span>Back to Explore Stays</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-[calc(100vh-76px)] bg-[#F7F7F3] text-[#202722] selection:bg-[#E8EFE8] selection:text-[#284B3C]">
      {/* Visual Signature: Painterly subtle wash in top right */}
      <div className="absolute top-0 right-0 w-[450px] h-[300px] pointer-events-none opacity-30 z-0">
        <BrushstrokeAccent variant="wash" color="sage" className="w-full h-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 pt-6 pb-36 lg:pb-24 lg:pt-8">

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
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold transition-all shadow-xs ${isSaved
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

            {/* Key Metrics Strip (Open editorial hairlines, zero boxes) */}
            <div className="grid grid-cols-2 gap-y-5 border-y border-[#E3E7E2] py-5 sm:grid-cols-4 sm:divide-x sm:divide-[#E3E7E2]">
              <div className="sm:pr-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#727A73]">Campus Distance</p>
                <p className="mt-1 text-sm font-extrabold text-[#202722]">{stay.commute.walkMinutes} min walk</p>
                <p className="text-[11px] text-[#727A73]">{stay.distance} km to gate</p>
              </div>
              <div className="sm:px-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#727A73]">Meals Included</p>
                <p className="mt-1 text-sm font-extrabold text-[#202722]">{stay.food}</p>
                <p className="text-[11px] text-[#727A73]">Mess on premises</p>
              </div>
              <div className="sm:px-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#727A73]">High-Speed Wi-Fi</p>
                <p className="mt-1 text-sm font-extrabold text-[#202722]">{stay.wifi.split(' ')[0]} Fiber</p>
                <p className="text-[11px] text-[#727A73]">Exam-ready speed</p>
              </div>
              <div className="sm:pl-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#727A73]">Bathroom</p>
                <p className="mt-1 text-sm font-extrabold text-[#202722]">{stay.bathroom}</p>
                <p className="text-[11px] text-[#727A73]">Hot water geyser</p>
              </div>
            </div>

            {/* About Property */}
            <div>
              <h2 className="font-['Allerta_Stencil',sans-serif] text-2xl text-[#202722]">
                About the property
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C6A62] sm:text-[15.5px] sm:leading-7">
                {stay.description}
              </p>
            </div>

            {/* Room Type Segmented Selector (Clean pill bar, no stacked boxes) */}
            <div className="border-t border-[#E3E7E2] pt-8">
              <div className="mb-4 flex items-baseline justify-between">
                <h2 className="font-['Allerta_Stencil',sans-serif] text-2xl text-[#202722]">
                  Select your room type
                </h2>
                <span className="text-xs font-semibold text-[#727A73]">Tap to update price</span>
              </div>

              <div className="grid grid-cols-1 gap-1.5 rounded-2xl bg-[#EAECE6] p-1.5 sm:grid-cols-3">
                {stay.roomTiers.map((tier) => {
                  const isSelected = selectedTier.id === tier.id
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTier(tier)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-left transition-all ${isSelected
                        ? 'bg-white text-[#1C2E24] shadow-sm'
                        : 'text-[#5C6A62] hover:text-[#1C2E24]'
                        }`}
                    >
                      <div>
                        <p className="text-[13px] font-extrabold">{tier.name}</p>
                        <p className="text-[11px] text-[#727A73]">{tier.bath}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[15px] font-extrabold text-[#284B3C]">
                          ₹{tier.price.toLocaleString('en-IN')}
                        </span>
                        <span className="block text-[10px] text-[#727A73]">/mo</span>
                      </div>
                    </button>
                  )
                })}
              </div>

              <p className="mt-3.5 inline-flex items-center gap-2 text-xs text-[#5C6A62]">
                <Sparkles className="size-3.5 text-[#284B3C] shrink-0" />
                <span>
                  Predominantly MRU Engineering, Law &amp; Design students • Verified quiet study hours
                </span>
              </p>
            </div>

            {/* Gated Details: Facilities, Commute, Dining & House Guidelines */}
            <AuthGateOverlay
              isAuthenticated={isAuthenticated}
              title="Sign in to unlock full hostel info"
              description="Log in or create a free student account to view Wi-Fi specs, meal timings, house rules, and caretaker phone number."
              redirectTo={`/property/${stay.id}`}
            >
              <div className="space-y-10">
                {/* Open Facilities List */}
                <div className="border-t border-[#E3E7E2] pt-8">
                  <div className="flex items-center justify-between">
                    <h2 className="font-['Allerta_Stencil',sans-serif] text-2xl text-[#202722]">
                      Facilities &amp; Perks
                    </h2>
                    <span className="text-xs font-bold text-[#284B3C]">
                      Zero Brokerage
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
                    {[
                      { icon: Wifi, label: 'High-Speed Wi-Fi', value: stay.wifi.split(' ').slice(0, 2).join(' ') },
                      { icon: UtensilsCrossed, label: 'Daily Meals', value: stay.food },
                      { icon: Bath, label: 'Bathroom', value: stay.bathroom },
                      { icon: Shirt, label: 'Laundry', value: stay.laundry },
                      { icon: Zap, label: 'Power Backup', value: '24/7 DG & UPS' },
                      { icon: Cctv, label: 'Security', value: 'CCTV & Biometric' },
                    ].map(({ icon: Icon, label, value }) => (
                      <div key={label} className="flex items-center gap-3.5">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#E1EAE2] text-[#223D2F]">
                          <Icon size={18} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold text-[#727A73]">{label}</p>
                          <p className="truncate text-[13.5px] font-bold text-[#202722]">{value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Open Commute & Dining Split */}
                <div className="grid grid-cols-1 gap-8 border-t border-[#E3E7E2] pt-8 sm:grid-cols-2">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#284B3C]">
                      <MapPin size={14} className="text-[#D97757]" />
                      <span>Campus Commute · {stay.distance} km</span>
                    </div>
                    <div className="mt-4 flex items-center gap-8">
                      <div className="flex items-center gap-2.5">
                        <Footprints size={20} className="text-[#284B3C]" />
                        <div>
                          <p className="text-[15px] font-extrabold text-[#202722]">{stay.commute.walkMinutes} min</p>
                          <p className="text-[11.5px] text-[#727A73]">Walk</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Bike size={20} className="text-[#D97757]" />
                        <div>
                          <p className="text-[15px] font-extrabold text-[#202722]">{stay.commute.cycleMinutes} min</p>
                          <p className="text-[11.5px] text-[#727A73]">Cycle / Auto</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D97757]">
                      <UtensilsCrossed size={14} />
                      <span>Dining Hours · {stay.dining.plan}</span>
                    </div>
                    <div className="mt-3.5 space-y-1.5">
                      {stay.dining.schedule.split('·').map((slot) => (
                        <p
                          key={slot}
                          className="flex items-center gap-2 text-[13px] font-semibold text-[#202722]"
                        >
                          <Clock size={13} className="text-[#284B3C] shrink-0" />
                          <span>{slot.trim()}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Open House Guidelines List */}
                <div className="border-t border-[#E3E7E2] pt-8">
                  <h2 className="font-['Allerta_Stencil',sans-serif] text-xl text-[#202722]">
                    House Guidelines
                  </h2>
                  <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {stay.rules.map((rule, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2.5 text-[13px] font-medium text-[#3F4F45]"
                      >
                        <ShieldCheck size={15} className="shrink-0 text-[#284B3C]" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AuthGateOverlay>

          </div>

          {/* ————— RIGHT SUPPORTING AREA (SINGLE UNIFIED STICKY CARD) ————— */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28">
              <div className="overflow-hidden rounded-3xl border border-[#E5EAE6] bg-white p-7 shadow-[0_12px_40px_-14px_rgba(20,40,30,0.12)]">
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

                <div className="mt-4 flex items-center gap-2 border-t border-[#EDF1EE] pt-4 text-xs font-semibold text-[#202722]">
                  <ShieldCheck size={16} className="text-[#284B3C]" />
                  <span>Zero Broker Commission • Direct Price</span>
                </div>

                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={handleContactProperty}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#284B3C] py-3.5 px-6 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[#203D32] transition-colors"
                  >
                    <Phone size={14} />
                    <span>Contact Property</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleGetDirections}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#284B3C]/25 bg-white py-3.5 px-6 text-xs font-bold uppercase tracking-wider text-[#284B3C] hover:border-[#284B3C] hover:bg-[#E8EFE8]/60 transition-all"
                  >
                    <Navigation size={14} />
                    <span>Directions</span>
                  </button>
                </div>

                {/* Integrated On-Site Caretaker Row (Masked until logged in) */}
                <div className="mt-6 flex items-center justify-between border-t border-[#EDF1EE] pt-5">
                  {isAuthenticated ? (
                    <>
                      <div>
                        <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#727A73]">
                          On-Site Caretaker
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-[#202722]">{stay.manager.name}</p>
                        <p className="text-[11.5px] text-[#727A73]">{stay.manager.phone}</p>
                      </div>
                      <a
                        href={`tel:${stay.manager.phone.replace(/\s+/g, '')}`}
                        className="inline-flex size-10 items-center justify-center rounded-full bg-[#E8EFE8] text-[#284B3C] transition-transform hover:scale-105"
                        aria-label={`Call ${stay.manager.name}`}
                      >
                        <Phone size={16} />
                      </a>
                    </>
                  ) : (
                    <>
                      <div>
                        <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#727A73]">
                          On-Site Caretaker
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-[#202722]">Verified Owner</p>
                        <p className="text-[11.5px] font-semibold text-[#727A73]">+91 ••••• •••••</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setLoginPromptOpen(true)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EFE8] px-3.5 py-2 text-[11.5px] font-bold text-[#284B3C] hover:bg-[#DCE6DF]"
                      >
                        <Lock size={12} />
                        <span>Unlock</span>
                      </button>
                    </>
                  )}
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

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleGetDirections}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#284B3C]/25 bg-white py-2.5 px-4 text-xs font-bold text-[#284B3C]"
            >
              <Navigation size={13} />
              <span>Directions</span>
            </button>
            <button
              type="button"
              onClick={handleContactProperty}
              className="inline-flex items-center gap-2 rounded-full bg-[#284B3C] py-2.5 px-5 text-xs font-bold uppercase tracking-wider text-white shadow-sm"
            >
              <Phone size={13} />
              <span>Contact</span>
            </button>
          </div>
        </div>

        {/* ————— 4. FULL-SCREEN LIGHTBOX MODAL (PORTAL ABOVE HEADER) ————— */}
        {typeof document !== 'undefined' &&
          createPortal(
            <AnimatePresence>
              {lightboxOpen && (
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={`${stay.name} photo gallery`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 z-[9999] flex flex-col justify-between bg-black/92 p-4 backdrop-blur-xl sm:p-8"
                >
                  <div className="flex items-center justify-between text-white">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-[#D97757]">
                        {stay.name}
                      </p>
                      <p className="text-[11px] text-white/75">
                        Photo {activePhotoIdx + 1} of {gallery.length} · Press Esc to close
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightboxOpen(false)}
                      aria-label="Close gallery"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-white/25"
                    >
                      <X size={16} />
                      <span>Close</span>
                    </button>
                  </div>

                  <div className="relative my-auto flex max-h-[72vh] w-full items-center justify-center">
                    <button
                      type="button"
                      onClick={() =>
                        setActivePhotoIdx((prev) => (prev - 1 + gallery.length) % gallery.length)
                      }
                      aria-label="Previous photograph"
                      className="absolute left-2 z-10 flex size-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/75 sm:left-4"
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
                      className="max-h-[72vh] max-w-full rounded-2xl object-contain shadow-2xl"
                    />

                    <button
                      type="button"
                      onClick={() => setActivePhotoIdx((prev) => (prev + 1) % gallery.length)}
                      aria-label="Next photograph"
                      className="absolute right-2 z-10 flex size-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/75 sm:right-4"
                    >
                      <ChevronRight size={22} />
                    </button>
                  </div>

                  {/* Thumbnails (no vertical scrollbar) */}
                  <div className="mx-auto flex max-w-xl items-center justify-center gap-2.5 overflow-x-auto overflow-y-hidden py-1.5">
                    {gallery.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActivePhotoIdx(idx)}
                        aria-label={`View photo ${idx + 1}`}
                        className={`relative size-14 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${idx === activePhotoIdx
                          ? 'border-[#D97757] opacity-100'
                          : 'border-transparent opacity-55 hover:opacity-90'
                          }`}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )}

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

        {/* ————— LOGIN REQUIRED FOR DIRECTIONS MODAL ————— */}
        <AnimatePresence>
          {loginPromptOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLoginPromptOpen(false)}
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
                  onClick={() => setLoginPromptOpen(false)}
                  aria-label="Close"
                  className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full bg-[#F7F7F3] text-[#5C6A62] hover:text-[#1C2E24]"
                >
                  <X size={16} />
                </button>

                <div className="flex size-11 items-center justify-center rounded-2xl bg-[#E8EFE8] text-[#284B3C]">
                  <Lock size={20} />
                </div>

                <h3 className="mt-4 text-lg font-extrabold text-[#1C2E24]">
                  Sign in for Directions
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#5C6A62]">
                  Please log in to your student account first so we can route you from your current location to{' '}
                  <strong className="text-[#1C2E24]">{stay.name}</strong> in Google Maps.
                </p>

                <div className="mt-6 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setLoginPromptOpen(false)}
                    className="flex-1 rounded-full border border-[#E5EAE6] py-2.5 text-[13px] font-semibold text-[#5C6A62] hover:bg-[#F7F7F3]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigate(`/login?redirect=${encodeURIComponent(`/property/${stay.id}`)}`)
                    }
                    className="flex-1 rounded-full bg-[#284B3C] py-2.5 text-[13px] font-bold text-white hover:bg-[#203D32]"
                  >
                    Log In →
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  )
}
