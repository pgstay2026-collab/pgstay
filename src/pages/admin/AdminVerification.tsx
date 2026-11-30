import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  ShieldAlert,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  MapPin,
  ExternalLink,
  ChevronRight,
  Filter,
  Check,
  X,
  FileText,
  User,
  Phone,
  UtensilsCrossed,
  Wifi,
  Shirt,
  Bath,
  ArrowRight,
  History,
  Sparkles,
} from 'lucide-react'
import {
  useVerificationData,
  type VerificationRecord,
  type VerificationDecisionType,
} from '../../utils/staysStore'
import { useAdminSettings } from '../../utils/adminSettings'
import { type Stay, type StayType } from '../../data/stays'
import { BrushstrokeAccent } from '../../components/common/BrushstrokeAccent'

type VerificationFilter = 'all' | 'pending' | 'corrections' | 'approved' | 'rejected'

export default function AdminVerification() {
  const { stays, records, approveProperty, requestCorrections, rejectProperty } = useVerificationData()
  const [settings] = useAdminSettings()

  // Selected filters
  const [statusFilter, setStatusFilter] = useState<VerificationFilter>('pending')
  const [typeFilter, setTypeFilter] = useState<'all' | StayType>('all')

  // Selected stay for detailed review view
  const [selectedStayId, setSelectedStayId] = useState<string | null>(() => {
    const firstPending = stays.find((s) => s.verificationStatus === 'Pending' || (!s.verified && s.status === 'Pending Review'))
    return firstPending?.id || stays[0]?.id || null
  })

  // Review decision form state
  const [reviewNotes, setReviewNotes] = useState('')
  const [reviewerName, setReviewerName] = useState(settings.adminName || 'Campus Safety Officer')
  const [feedbackToast, setFeedbackToast] = useState<{ message: string; type: 'success' | 'warning' | 'error' } | null>(null)
  const [isDecisionModalOpen, setIsDecisionModalOpen] = useState(false)
  const [activeDecisionType, setActiveDecisionType] = useState<VerificationDecisionType | null>(null)

  // 5-Point Physical Audit Checklist
  const [auditChecklist, setAuditChecklist] = useState<Record<string, boolean>>({
    studentId: true,
    fireSafety: true,
    roWater: true,
    wifiSpeed: true,
    gateDistance: true,
  })

  const toggleChecklistItem = (key: string) => {
    setAuditChecklist((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  // Filtered queue of stays
  const filteredStays = useMemo(() => {
    return stays.filter((stay) => {
      // Type filter
      if (typeFilter !== 'all' && stay.type !== typeFilter) return false

      // Status filter
      const vStatus = stay.verificationStatus || (stay.verified ? 'Approved' : 'Pending')
      if (statusFilter === 'pending') {
        return vStatus === 'Pending' || (!stay.verified && stay.status === 'Pending Review')
      }
      if (statusFilter === 'corrections') {
        return vStatus === 'Needs Corrections'
      }
      if (statusFilter === 'approved') {
        return vStatus === 'Approved' || stay.verified
      }
      if (statusFilter === 'rejected') {
        return vStatus === 'Rejected'
      }
      return true
    })
  }, [stays, statusFilter, typeFilter])

  // Count badges
  const pendingCount = stays.filter((s) => s.verificationStatus === 'Pending' || (!s.verified && s.status === 'Pending Review')).length
  const correctionsCount = stays.filter((s) => s.verificationStatus === 'Needs Corrections').length
  const approvedCount = stays.filter((s) => s.verificationStatus === 'Approved' || s.verified).length
  const rejectedCount = stays.filter((s) => s.verificationStatus === 'Rejected').length

  // Selected stay details
  const activeStay = stays.find((s) => s.id === selectedStayId) || filteredStays[0] || stays[0]

  // Filter verification records for active stay
  const stayHistory = useMemo(() => {
    if (!activeStay) return []
    return records.filter((r) => r.stayId === activeStay.id)
  }, [records, activeStay])

  // Handlers
  const handleOpenDecision = (type: VerificationDecisionType) => {
    setActiveDecisionType(type)
    setReviewNotes('')
    setIsDecisionModalOpen(true)
  }

  const handleSubmitDecision = (e: React.FormEvent) => {
    e.preventDefault()
    if (!activeStay || !activeDecisionType) return

    if ((activeDecisionType === 'Needs Corrections' || activeDecisionType === 'Rejected') && !reviewNotes.trim()) {
      alert('Please record an explicit rationale or audit notes for this decision.')
      return
    }

    if (activeDecisionType === 'Approved') {
      approveProperty(activeStay.id, reviewNotes.trim() || 'Verified on-site accommodation standards and MRU distance.', reviewerName)
      setFeedbackToast({
        message: `${activeStay.name} is now approved and verified for campus discovery!`,
        type: 'success',
      })
    } else if (activeDecisionType === 'Needs Corrections') {
      requestCorrections(activeStay.id, reviewNotes.trim(), reviewerName)
      setFeedbackToast({
        message: `Corrections requested for ${activeStay.name}. Status marked as Pending Review.`,
        type: 'warning',
      })
    } else if (activeDecisionType === 'Rejected') {
      rejectProperty(activeStay.id, reviewNotes.trim(), reviewerName)
      setFeedbackToast({
        message: `${activeStay.name} was rejected and removed from public listings.`,
        type: 'error',
      })
    }

    setIsDecisionModalOpen(false)
    setActiveDecisionType(null)
    setReviewNotes('')

    setTimeout(() => {
      setFeedbackToast(null)
    }, 4500)
  }

  return (
    <div className="space-y-8 animate-fade-in font-['Manrope',sans-serif]">
      {/* Toast Notification */}
      {feedbackToast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl text-xs font-bold shadow-xl border transition-all animate-bounce-subtle ${
            feedbackToast.type === 'success'
              ? 'bg-[#284B3C] text-white border-[#203D32]'
              : feedbackToast.type === 'warning'
              ? 'bg-[#D97757] text-white border-[#C26243]'
              : 'bg-[#202722] text-white border-white/10'
          }`}
        >
          {feedbackToast.type === 'success' && <CheckCircle2 className="size-4 shrink-0 text-[#E8EFE8]" />}
          {feedbackToast.type === 'warning' && <AlertTriangle className="size-4 shrink-0 text-white" />}
          {feedbackToast.type === 'error' && <XCircle className="size-4 shrink-0 text-white" />}
          <span>{feedbackToast.message}</span>
        </div>
      )}

      {/* ————— 1. WORKSPACE HEADER & AUDIT PRINCIPLES ————— */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F0EBE2] shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-40 pointer-events-none opacity-20">
          <BrushstrokeAccent variant="wash" color="sage" className="w-full h-full" />
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold uppercase tracking-wider bg-[#E8EFE8] text-[#284B3C]">
                <ShieldCheck className="size-3.5 text-[#284B3C]" />
                On-Site Audit & Credentialing
              </span>
            </div>
            <h1 className="font-['Allerta_Stencil',sans-serif] text-2xl sm:text-3xl text-[#202722] tracking-tight">
              Verification Workspace
            </h1>
            <p className="text-sm text-[#727A73] mt-1 max-w-2xl leading-relaxed">
              Evidence-based review of student accommodation around MRU. Verify landlord identity, physical proximity, meal standards, and fire security before listing publicly.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3.5 rounded-2xl bg-[#F7F7F3] border border-[#F0EBE2] text-right">
              <span className="text-[11px] font-bold text-[#727A73] uppercase tracking-wider block">
                Pending Verification
              </span>
              <span className="font-['Allerta_Stencil',sans-serif] text-2xl font-bold text-[#D97757]">
                {pendingCount} Stays
              </span>
            </div>
          </div>
        </div>

        {/* Audit Guideline Notice */}
        <div className="mt-6 pt-5 border-t border-[#F0EBE2] grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#727A73]">
          <div className="flex items-start gap-2.5">
            <span className="size-1.5 rounded-full bg-[#284B3C] mt-1.5 shrink-0" />
            <p>
              <strong className="text-[#202722]">Explicit Approval:</strong> Stays are only marked verified through active manual review of warden credentials and student lease standards.
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <span className="size-1.5 rounded-full bg-[#D97757] mt-1.5 shrink-0" />
            <p>
              <strong className="text-[#202722]">Mandatory Rationale:</strong> Rejection or correction requests must record clear, actionable notes for the host.
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <span className="size-1.5 rounded-full bg-[#284B3C] mt-1.5 shrink-0" />
            <p>
              <strong className="text-[#202722]">Proximity Audit:</strong> Confirm pedestrian routes to MRU Gates 1, 2, or 3 along verified paved pathways.
            </p>
          </div>
        </div>
      </div>

      {/* ————— 2. MAIN 2-COLUMN REVIEW LAYOUT ————— */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Queue of Stays (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Filter Bar */}
          <div className="bg-white rounded-2xl p-4 border border-[#F0EBE2] shadow-xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#F0EBE2]">
              <span className="text-xs font-bold text-[#202722] flex items-center gap-1.5">
                <Filter className="size-3.5 text-[#284B3C]" />
                Verification Queue ({filteredStays.length})
              </span>

              {/* Property Type Dropdown */}
              <select
                aria-label="Filter queue by accommodation type"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as 'all' | StayType)}
                className="text-xs font-semibold bg-[#F7F7F3] border border-[#F0EBE2] rounded-lg px-2.5 py-1 text-[#202722] focus:outline-none focus:ring-1 focus:ring-[#284B3C]"
              >
                <option value="all">All Types</option>
                <option value="Hostel">Hostels</option>
                <option value="PG">PGs</option>
                <option value="Co-living">Co-living</option>
              </select>
            </div>

            {/* Status Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              <button
                type="button"
                onClick={() => setStatusFilter('pending')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
                  statusFilter === 'pending'
                    ? 'bg-[#284B3C] text-white shadow-xs'
                    : 'bg-[#F7F7F3] text-[#727A73] hover:text-[#202722]'
                }`}
              >
                <span>Pending</span>
                <span className={`px-1.5 py-0.2 text-[10px] rounded-full ${
                  statusFilter === 'pending' ? 'bg-white/25 text-white' : 'bg-[#E8EFE8] text-[#284B3C]'
                }`}>
                  {pendingCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setStatusFilter('corrections')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
                  statusFilter === 'corrections'
                    ? 'bg-[#D97757] text-white shadow-xs'
                    : 'bg-[#F7F7F3] text-[#727A73] hover:text-[#202722]'
                }`}
              >
                <span>Corrections</span>
                <span className={`px-1.5 py-0.2 text-[10px] rounded-full ${
                  statusFilter === 'corrections' ? 'bg-white/25 text-white' : 'bg-[#F0EBE2] text-[#202722]'
                }`}>
                  {correctionsCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setStatusFilter('approved')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
                  statusFilter === 'approved'
                    ? 'bg-[#203D32] text-white shadow-xs'
                    : 'bg-[#F7F7F3] text-[#727A73] hover:text-[#202722]'
                }`}
              >
                <span>Verified</span>
                <span className={`px-1.5 py-0.2 text-[10px] rounded-full ${
                  statusFilter === 'approved' ? 'bg-white/25 text-white' : 'bg-[#F0EBE2] text-[#202722]'
                }`}>
                  {approvedCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 ${
                  statusFilter === 'all'
                    ? 'bg-[#202722] text-white shadow-xs'
                    : 'bg-[#F7F7F3] text-[#727A73] hover:text-[#202722]'
                }`}
              >
                All
              </button>
            </div>
          </div>

          {/* Queue List Items */}
          <div className="space-y-3">
            {filteredStays.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 border border-[#F0EBE2] text-center">
                <CheckCircle2 className="size-8 text-[#284B3C] mx-auto mb-2 opacity-80" />
                <p className="text-sm font-bold text-[#202722]">Queue is clear</p>
                <p className="text-xs text-[#727A73] mt-1">
                  No properties currently match this filter.
                </p>
              </div>
            ) : (
              filteredStays.map((stay) => {
                const isSelected = stay.id === activeStay?.id
                const vStatus = stay.verificationStatus || (stay.verified ? 'Approved' : 'Pending')

                return (
                  <button
                    key={stay.id}
                    type="button"
                    onClick={() => setSelectedStayId(stay.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-4 ${
                      isSelected
                        ? 'bg-white border-[#284B3C] shadow-md ring-2 ring-[#284B3C]/10'
                        : 'bg-white border-[#F0EBE2] hover:border-[#284B3C]/40 shadow-xs'
                    }`}
                  >
                    <img
                      src={stay.image}
                      alt={stay.name}
                      className="size-16 rounded-xl object-cover shrink-0 bg-[#E8EFE8]"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            vStatus === 'Approved'
                              ? 'bg-[#E8EFE8] text-[#284B3C]'
                              : vStatus === 'Needs Corrections'
                              ? 'bg-[#F0EBE2] text-[#D97757]'
                              : vStatus === 'Rejected'
                              ? 'bg-red-50 text-red-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {vStatus}
                        </span>
                        <span className="text-[11px] text-[#727A73]">{stay.type}</span>
                      </div>

                      <h2 className="font-['Allerta_Stencil',sans-serif] text-sm text-[#202722] truncate">
                        {stay.name}
                      </h2>
                      <p className="text-xs text-[#727A73] flex items-center gap-1 mt-0.5 truncate">
                        <MapPin className="size-3 shrink-0 text-[#284B3C]" />
                        <span>{stay.area}</span>
                        <span>•</span>
                        <span>{stay.distance} km</span>
                      </p>
                    </div>

                    <ChevronRight
                      className={`size-5 transition-transform shrink-0 ${
                        isSelected ? 'text-[#284B3C] translate-x-1' : 'text-[#727A73]/50'
                      }`}
                    />
                  </button>
                )
              })
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Detailed Review Experience (7 cols) */}
        <div className="lg:col-span-7">
          {activeStay ? (
            <div className="bg-white rounded-3xl border border-[#F0EBE2] shadow-sm overflow-hidden">
              
              {/* Photo & Identity Banner */}
              <div className="relative aspect-[16/8] sm:aspect-[16/7] w-full overflow-hidden bg-[#203D32]">
                <img
                  src={activeStay.image}
                  alt={activeStay.name}
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#202722]/85 via-transparent to-black/25" />

                {/* Status Badge in Photo */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold shadow-md uppercase tracking-wider backdrop-blur-md ${
                      activeStay.verificationStatus === 'Approved' || activeStay.verified
                        ? 'bg-[#284B3C]/90 text-white'
                        : activeStay.verificationStatus === 'Needs Corrections'
                        ? 'bg-[#D97757]/90 text-white'
                        : activeStay.verificationStatus === 'Rejected'
                        ? 'bg-red-700/90 text-white'
                        : 'bg-amber-600/90 text-white'
                    }`}
                  >
                    <span className="size-1.5 rounded-full bg-white animate-pulse" />
                    {activeStay.verificationStatus || (activeStay.verified ? 'Approved' : 'Pending Review')}
                  </span>
                </div>

                {/* Student View Shortcut */}
                <div className="absolute top-4 right-4">
                  <Link
                    to={`/property/${activeStay.id}`}
                    target={settings.autoOpenPreviews ? '_blank' : undefined}
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 hover:bg-white text-[#202722] text-xs font-bold shadow-md transition-all backdrop-blur-sm"
                  >
                    <ExternalLink className="size-3.5" />
                    <span>Open Student View</span>
                  </Link>
                </div>

                {/* Bottom Overlay Title */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs uppercase tracking-widest text-[#E8EFE8] font-bold">
                    {activeStay.type} • {activeStay.gender}
                  </p>
                  <h2 className="font-['Allerta_Stencil',sans-serif] text-xl sm:text-2xl mt-0.5 tracking-tight">
                    {activeStay.name}
                  </h2>
                </div>
              </div>

              {/* Gallery Thumbnails Strip */}
              {activeStay.gallery && activeStay.gallery.length > 0 && (
                <div className="flex items-center gap-2 px-6 py-3 bg-[#F7F7F3] border-b border-[#F0EBE2] overflow-x-auto no-scrollbar">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#727A73] shrink-0 mr-1">
                    Submitted Evidence ({activeStay.gallery.length} photos):
                  </span>
                  {activeStay.gallery.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`Evidence ${idx + 1}`}
                      className="size-11 rounded-lg object-cover border border-[#F0EBE2] shrink-0 hover:scale-105 transition-transform"
                    />
                  ))}
                </div>
              )}

              {/* Review Content Body */}
              <div className="p-6 sm:p-8 space-y-8">
                
                {/* 1. Quick Info Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-6 border-b border-[#F0EBE2]">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#727A73] block">
                      Monthly Fee
                    </span>
                    <span className="font-['Allerta_Stencil',sans-serif] text-lg text-[#202722]">
                      ₹{activeStay.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[11px] text-[#727A73] block">/ month</span>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#727A73] block">
                      MRU Proximity
                    </span>
                    <span className="text-sm font-bold text-[#284B3C] flex items-center gap-1 mt-1">
                      <MapPin className="size-3.5" />
                      {activeStay.distance} km from campus
                    </span>
                    <span className="text-[11px] text-[#727A73] block">{activeStay.area}</span>
                    {activeStay.distance > settings.campusRadiusThresholdKm && (
                      <span className="text-[10px] font-semibold text-[#D97757] block mt-0.5">
                        &gt; {settings.campusRadiusThresholdKm} km radius
                      </span>
                    )}
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#727A73] block">
                      Commute Time
                    </span>
                    <span className="text-sm font-bold text-[#202722] block mt-1">
                      {activeStay.commute.walkMinutes} min walk
                    </span>
                    <span className="text-[11px] text-[#727A73] block">
                      {activeStay.commute.cycleMinutes} min cycle
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#727A73] block">
                      Host Contact
                    </span>
                    <span className="text-xs font-bold text-[#202722] block mt-1 truncate">
                      {activeStay.manager.name}
                    </span>
                    <span className="text-[11px] text-[#727A73] block truncate">
                      {activeStay.manager.phone}
                    </span>
                  </div>
                </div>

                {/* 2. Room Tiers & Sharing Formats */}
                <div className="space-y-3">
                  <h3 className="font-['Allerta_Stencil',sans-serif] text-sm text-[#202722] uppercase tracking-wider flex items-center gap-2">
                    <span>Room Configurations & Pricing</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {activeStay.roomTiers.map((tier) => (
                      <div
                        key={tier.id}
                        className="p-3.5 rounded-2xl bg-[#F7F7F3] border border-[#F0EBE2] space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#202722]">{tier.name}</span>
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-white text-[#284B3C]">
                            {tier.available ? 'Available' : 'Full'}
                          </span>
                        </div>
                        <p className="font-['Allerta_Stencil',sans-serif] text-sm text-[#284B3C]">
                          ₹{tier.price.toLocaleString('en-IN')}{' '}
                          <span className="text-[10px] text-[#727A73] font-sans">/ mo</span>
                        </p>
                        <p className="text-[11px] text-[#727A73]">{tier.bath}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Dining & Amenities Verification */}
                <div className="space-y-3">
                  <h3 className="font-['Allerta_Stencil',sans-serif] text-sm text-[#202722] uppercase tracking-wider">
                    Dining Plan & Facilities
                  </h3>
                  <div className="p-4 rounded-2xl bg-[#F7F7F3] border border-[#F0EBE2] space-y-3 text-xs">
                    <div className="flex items-start gap-3">
                      <UtensilsCrossed className="size-4 text-[#284B3C] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-[#202722]">{activeStay.dining.plan}:</strong>{' '}
                        <span className="text-[#727A73]">{activeStay.dining.notes}</span>
                        <p className="text-[11px] text-[#284B3C] font-semibold mt-0.5">
                          Schedule: {activeStay.dining.schedule}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#F0EBE2] grid grid-cols-1 sm:grid-cols-3 gap-2 text-[#727A73]">
                      <span className="flex items-center gap-1.5">
                        <Wifi className="size-3.5 text-[#284B3C]" />
                        {activeStay.wifi}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Shirt className="size-3.5 text-[#284B3C]" />
                        {activeStay.laundry}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Bath className="size-3.5 text-[#284B3C]" />
                        {activeStay.bathroom}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 4. House Rules & Safety Notes */}
                <div className="space-y-3">
                  <h3 className="font-['Allerta_Stencil',sans-serif] text-sm text-[#202722] uppercase tracking-wider">
                    Safety & Premises Rules
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[#727A73]">
                    {activeStay.rules.map((rule, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="size-1 rounded-full bg-[#D97757] mt-1.5 shrink-0" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs bg-[#E8EFE8]/60 text-[#284B3C] p-3 rounded-xl border border-[#284B3C]/10">
                    <strong>Commute Audit:</strong> {activeStay.commute.note}
                  </p>
                </div>

                {/* 5. Existing Admin Audit Notes & Decisions */}
                {activeStay.verificationNotes && (
                  <div className="p-4 rounded-2xl bg-[#F0EBE2]/60 border border-[#F0EBE2] space-y-1">
                    <span className="text-[11px] font-bold text-[#D97757] uppercase tracking-wider block">
                      Current Review Notes on Record
                    </span>
                    <p className="text-xs text-[#202722] font-medium leading-relaxed">
                      {activeStay.verificationNotes}
                    </p>
                    {activeStay.lastReviewedAt && (
                      <span className="text-[10px] text-[#727A73] block pt-1">
                        Last reviewed: {activeStay.lastReviewedAt}
                      </span>
                    )}
                  </div>
                )}

                {/* 5-Point Physical Safety & Standard Compliance Checklist */}
                <div className="space-y-3 pt-6 border-t border-[#F0EBE2]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="size-4 text-[#284B3C]" />
                      <h4 className="font-['Allerta_Stencil',sans-serif] text-sm text-[#202722] uppercase tracking-wider">
                        5-Point Campus Safety & Operations Checklist
                      </h4>
                    </div>
                    <span className="text-[11px] font-bold text-[#284B3C] bg-[#E8EFE8] px-2.5 py-0.5 rounded-full">
                      {Object.values(auditChecklist).filter(Boolean).length} of 5 verified
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {[
                      { key: 'studentId', title: 'Student ID Requirement', desc: 'Strict student admission policy with verified university ID logging.' },
                      { key: 'fireSafety', title: 'Fire & Power Redundancy', desc: 'Circuit breakers installed; DG generator backup operational.' },
                      { key: 'roWater', title: 'RO Drinking Water & Mess', desc: 'Multi-stage RO water filter log certified; sanitary food preparation.' },
                      { key: 'wifiSpeed', title: 'High-Speed Wi-Fi Speedtest', desc: 'Minimum 50+ Mbps fiber connection verified across all room tiers.' },
                      { key: 'gateDistance', title: 'Gate Walking Path Audit', desc: 'Pedestrian route to MRU Gate 1/2 inspected and lighted.' },
                    ].map((item) => {
                      const isChecked = auditChecklist[item.key]
                      return (
                        <div
                          key={item.key}
                          onClick={() => toggleChecklistItem(item.key)}
                          className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                            isChecked
                              ? 'bg-[#E8EFE8]/40 border-[#284B3C]/30 text-[#202722]'
                              : 'bg-white border-[#F0EBE2] text-[#727A73] hover:border-[#284B3C]/20'
                          }`}
                        >
                          <div
                            className={`flex size-5 shrink-0 items-center justify-center rounded-md border mt-0.5 transition-colors ${
                              isChecked
                                ? 'bg-[#284B3C] border-[#284B3C] text-white'
                                : 'border-[#F0EBE2] bg-white text-transparent'
                            }`}
                          >
                            <Check size={12} strokeWidth={3} />
                          </div>
                          <div className="text-xs">
                            <span className="font-bold text-[#202722] block">{item.title}</span>
                            <span className="text-[11px] text-[#727A73] block mt-0.5 leading-snug">{item.desc}</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* 6. Verification Decision Action Bar */}
                <div className="pt-6 border-t border-[#F0EBE2] space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="font-['Allerta_Stencil',sans-serif] text-base text-[#202722]">
                        Record Verification Decision
                      </h4>
                      <p className="text-xs text-[#727A73]">
                        Select a decision below to update the property's verification status across all views.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => handleOpenDecision('Approved')}
                      className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#284B3C] text-white text-xs font-bold hover:bg-[#203D32] transition-all shadow-sm active:scale-[0.98]"
                    >
                      <CheckCircle2 className="size-4 text-[#E8EFE8]" />
                      <span>Approve & Verify</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenDecision('Needs Corrections')}
                      className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#F0EBE2] text-[#D97757] border border-[#D97757]/30 text-xs font-bold hover:bg-[#D97757] hover:text-white transition-all shadow-xs active:scale-[0.98]"
                    >
                      <AlertTriangle className="size-4" />
                      <span>Request Corrections</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenDecision('Rejected')}
                      className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-white border border-red-200 text-red-700 text-xs font-bold hover:bg-red-50 transition-all shadow-xs active:scale-[0.98]"
                    >
                      <XCircle className="size-4 text-red-600" />
                      <span>Reject Listing</span>
                    </button>
                  </div>
                </div>

                {/* 7. Verification Decision History Log */}
                <div className="pt-6 border-t border-[#F0EBE2] space-y-3">
                  <div className="flex items-center gap-2">
                    <History className="size-4 text-[#284B3C]" />
                    <h4 className="font-['Allerta_Stencil',sans-serif] text-sm text-[#202722] uppercase tracking-wider">
                      Audit Decision History ({stayHistory.length})
                    </h4>
                  </div>

                  {stayHistory.length === 0 ? (
                    <p className="text-xs text-[#727A73] italic">
                      No prior decisions logged for this listing.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {stayHistory.map((rec) => (
                        <div
                          key={rec.id}
                          className="p-3 rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] space-y-1 text-xs"
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                rec.decision === 'Approved'
                                  ? 'bg-[#E8EFE8] text-[#284B3C]'
                                  : rec.decision === 'Needs Corrections'
                                  ? 'bg-[#F0EBE2] text-[#D97757]'
                                  : 'bg-red-100 text-red-700'
                              }`}
                            >
                              {rec.decision}
                            </span>
                            <span className="text-[11px] text-[#727A73]">{rec.timestamp}</span>
                          </div>
                          <p className="text-[#202722] font-medium mt-1">{rec.notes}</p>
                          <p className="text-[10px] text-[#727A73]">Reviewer: {rec.reviewer}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-[#F0EBE2]">
              <p className="text-sm text-[#727A73]">Select a stay from the queue to inspect details.</p>
            </div>
          )}
        </div>

      </div>

      {/* ————— 3. DECISION RECORDING MODAL ————— */}
      {isDecisionModalOpen && activeDecisionType && activeStay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#202722]/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl border border-[#F0EBE2] shadow-2xl max-w-lg w-full p-6 sm:p-8 space-y-5 animate-scale-up">
            
            <div className="flex items-start justify-between">
              <div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    activeDecisionType === 'Approved'
                      ? 'bg-[#E8EFE8] text-[#284B3C]'
                      : activeDecisionType === 'Needs Corrections'
                      ? 'bg-[#F0EBE2] text-[#D97757]'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  Decision: {activeDecisionType}
                </span>
                <h3 className="font-['Allerta_Stencil',sans-serif] text-xl text-[#202722] mt-1">
                  {activeStay.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsDecisionModalOpen(false)}
                className="p-1.5 rounded-full text-[#727A73] hover:bg-[#F7F7F3]"
              >
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitDecision} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#202722] block mb-1">
                  Reviewer Identity
                </label>
                <input
                  type="text"
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  className="w-full text-xs font-medium px-3.5 py-2.5 rounded-xl border border-[#F0EBE2] bg-[#F7F7F3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#284B3C]/20"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#202722] block mb-1">
                  Review & Audit Notes {activeDecisionType !== 'Approved' && <span className="text-red-500">*</span>}
                </label>
                <textarea
                  rows={4}
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                  placeholder={
                    activeDecisionType === 'Approved'
                      ? 'e.g. On-site audit passed. Paved walking route to MRU Gate verified. Emergency contact confirmed.'
                      : activeDecisionType === 'Needs Corrections'
                      ? 'e.g. Please clarify curfew entry policy for 2nd year students and upload high-resolution dining hall photo.'
                      : 'e.g. Property does not meet minimum student safety and fire exit standards.'
                  }
                  className="w-full text-xs font-medium p-3.5 rounded-xl border border-[#F0EBE2] bg-[#F7F7F3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#284B3C]/20 leading-relaxed"
                  required={activeDecisionType !== 'Approved'}
                />
                <p className="text-[11px] text-[#727A73] mt-1">
                  These notes will be archived in the property record and displayed to administrators.
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#F0EBE2]">
                <button
                  type="button"
                  onClick={() => setIsDecisionModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-[#727A73] hover:bg-[#F7F7F3]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold text-white shadow-xs transition-all ${
                    activeDecisionType === 'Approved'
                      ? 'bg-[#284B3C] hover:bg-[#203D32]'
                      : activeDecisionType === 'Needs Corrections'
                      ? 'bg-[#D97757] hover:bg-[#C26243]'
                      : 'bg-red-700 hover:bg-red-800'
                  }`}
                >
                  Confirm & Commit Decision
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </div>
  )
}

