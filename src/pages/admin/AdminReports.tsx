import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  FileEdit,
  ExternalLink,
  MessageSquare,
  ShieldAlert,
  User,
  Building2,
  Check,
  X,
  Sparkles,
  Info,
  RotateCcw,
} from 'lucide-react'
import {
  useReportsData,
  useStays,
  type PlatformReport,
  type ReportCategory,
  type ReportStatus,
} from '../../utils/staysStore'
import { useAdminSettings } from '../../utils/adminSettings'
import { BrushstrokeAccent } from '../../components/common/BrushstrokeAccent'

const CATEGORY_OPTIONS: Array<{ label: string; value: 'all' | ReportCategory }> = [
  { label: 'All Categories', value: 'all' },
  { label: 'Inaccurate property information', value: 'Inaccurate property information' },
  { label: 'Incorrect pricing or facilities', value: 'Incorrect pricing or facilities' },
  { label: 'Unavailable accommodation', value: 'Unavailable accommodation' },
  { label: 'Misleading photographs', value: 'Misleading photographs' },
  { label: 'Other concerns', value: 'Other concerns' },
]

export default function AdminReports() {
  const { reports, updateReportStatus, resolveReport, dismissReport, resetReports } = useReportsData()
  const [stays] = useStays()
  const [settings] = useAdminSettings()

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | ReportStatus>('all')
  const [categoryFilter, setCategoryFilter] = useState<'all' | ReportCategory>('all')

  // Selected report for review / action modal
  const [activeReport, setActiveReport] = useState<PlatformReport | null>(null)
  const [actionType, setActionType] = useState<'review' | 'resolve' | 'dismiss' | null>(null)
  const [adminNotes, setAdminNotes] = useState('')
  const [actionTakenNote, setActionTakenNote] = useState('')
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null)

  // Filtered reports
  const filteredReports = useMemo(() => {
    return reports.filter((rep) => {
      // Status filter
      if (statusFilter !== 'all' && rep.status !== statusFilter) return false

      // Category filter
      if (categoryFilter !== 'all' && rep.category !== categoryFilter) return false

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchesStay = rep.stayName?.toLowerCase().includes(q)
        const matchesDesc = rep.description.toLowerCase().includes(q)
        const matchesReporter = rep.reporterName.toLowerCase().includes(q)
        const matchesCat = rep.category.toLowerCase().includes(q)
        if (!matchesStay && !matchesDesc && !matchesReporter && !matchesCat) return false
      }

      return true
    })
  }, [reports, statusFilter, categoryFilter, searchQuery])

  // Status counts
  const newCount = reports.filter((r) => r.status === 'New').length
  const underReviewCount = reports.filter((r) => r.status === 'Under Review').length
  const resolvedCount = reports.filter((r) => r.status === 'Resolved').length
  const dismissedCount = reports.filter((r) => r.status === 'Dismissed').length

  // Handlers
  const handleOpenAction = (rep: PlatformReport, type: 'review' | 'resolve' | 'dismiss') => {
    setActiveReport(rep)
    setActionType(type)
    setAdminNotes(rep.adminNotes || '')
    setActionTakenNote(rep.actionTaken || '')
  }

  const handleSubmitAction = (e: React.FormEvent) => {
    e.preventDefault()
    if (!activeReport || !actionType) return

    if (actionType === 'review') {
      updateReportStatus(activeReport.id, 'Under Review', adminNotes.trim())
      setFeedbackToast(`Report #${activeReport.id} marked as Under Review.`)
    } else if (actionType === 'resolve') {
      if (!adminNotes.trim()) {
        alert('Please provide resolution details.')
        return
      }
      resolveReport(activeReport.id, adminNotes.trim(), actionTakenNote.trim() || 'Issue addressed by admin.')
      setFeedbackToast(`Report #${activeReport.id} resolved successfully.`)
    } else if (actionType === 'dismiss') {
      if (!adminNotes.trim()) {
        alert('Please provide a reason for dismissing this report.')
        return
      }
      dismissReport(activeReport.id, adminNotes.trim())
      setFeedbackToast(`Report #${activeReport.id} dismissed.`)
    }

    setActiveReport(null)
    setActionType(null)
    setAdminNotes('')
    setActionTakenNote('')

    setTimeout(() => {
      setFeedbackToast(null)
    }, 4000)
  }

  return (
    <div className="space-y-8 animate-fade-in font-['Manrope',sans-serif]">
      {/* Toast Notification */}
      {feedbackToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-xl text-xs font-bold bg-[#284B3C] text-white shadow-xl border border-[#203D32] animate-bounce-subtle">
          <CheckCircle2 className="size-4 text-[#E8EFE8]" />
          <span>{feedbackToast}</span>
        </div>
      )}

      {/* ————— 1. WORKSPACE HEADER ————— */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F0EBE2] shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-40 pointer-events-none opacity-20">
          <BrushstrokeAccent variant="wash" color="coral" className="w-full h-full" />
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold uppercase tracking-wider bg-[#F0EBE2] text-[#D97757]">
                <AlertCircle className="size-3.5 text-[#D97757]" />
                Student Safety & Integrity
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold uppercase tracking-wider bg-[#E8EFE8] text-[#284B3C]">
                Demo Sample Data
              </span>
            </div>

            <h1 className="font-['Allerta_Stencil',sans-serif] text-2xl sm:text-3xl text-[#202722] tracking-tight">
              Reports & Listing Feedback
            </h1>
            <p className="text-sm text-[#727A73] mt-1 max-w-2xl leading-relaxed">
              Investigate student-submitted concerns regarding inaccurate rents, misleading photos, or unavailable beds. Resolve issues to maintain trust across MRU campus.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3.5 rounded-2xl bg-[#F7F7F3] border border-[#F0EBE2] text-right">
              <span className="text-[11px] font-bold text-[#727A73] uppercase tracking-wider block">
                Reports Requiring Attention
              </span>
              <span className="font-['Allerta_Stencil',sans-serif] text-2xl font-bold text-[#D97757]">
                {newCount + underReviewCount} Active
              </span>
            </div>
          </div>
        </div>

        {/* Demo Data Notice */}
        <div className="mt-5 pt-4 border-t border-[#F0EBE2] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#727A73]">
          <div className="flex items-center gap-2">
            <Info className="size-4 text-[#284B3C] shrink-0" />
            <span>
              All reports are stored in local demonstration storage (<code className="text-[#202722] font-semibold">localStorage</code>). Resolving reports updates shared state.
            </span>
          </div>

          <button
            type="button"
            onClick={resetReports}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#727A73] hover:text-[#284B3C] self-start sm:self-auto"
          >
            <RotateCcw className="size-3" />
            <span>Reset Demo Reports</span>
          </button>
        </div>
      </div>

      {/* ————— 2. FILTERS & SEARCH BAR ————— */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#F0EBE2] shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#727A73]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search reports by property, keyword, or reporter..."
              className="w-full pl-10 pr-4 py-2 text-xs font-medium rounded-xl bg-[#F7F7F3] border border-[#F0EBE2] text-[#202722] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#284B3C]/10"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#727A73] hover:text-[#202722]"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#727A73] hidden sm:inline">Category:</span>
            <select
              aria-label="Filter reports by grievance category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as 'all' | ReportCategory)}
              className="text-xs font-semibold bg-[#F7F7F3] border border-[#F0EBE2] rounded-xl px-3 py-2 text-[#202722] focus:outline-none focus:ring-1 focus:ring-[#284B3C]"
            >
              {CATEGORY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-2 pt-2 border-t border-[#F0EBE2] overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 ${
              statusFilter === 'all'
                ? 'bg-[#202722] text-white shadow-xs'
                : 'bg-[#F7F7F3] text-[#727A73] hover:text-[#202722]'
            }`}
          >
            All Reports ({reports.length})
          </button>

          <button
            type="button"
            onClick={() => setStatusFilter('New')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
              statusFilter === 'New'
                ? 'bg-[#D97757] text-white shadow-xs'
                : 'bg-[#F7F7F3] text-[#727A73] hover:text-[#202722]'
            }`}
          >
            <span>New</span>
            <span className={`px-1.5 py-0.2 text-[10px] rounded-full ${
              statusFilter === 'New' ? 'bg-white/25 text-white' : 'bg-[#F0EBE2] text-[#D97757]'
            }`}>
              {newCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setStatusFilter('Under Review')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
              statusFilter === 'Under Review'
                ? 'bg-[#284B3C] text-white shadow-xs'
                : 'bg-[#F7F7F3] text-[#727A73] hover:text-[#202722]'
            }`}
          >
            <span>Under Review</span>
            <span className={`px-1.5 py-0.2 text-[10px] rounded-full ${
              statusFilter === 'Under Review' ? 'bg-white/25 text-white' : 'bg-[#E8EFE8] text-[#284B3C]'
            }`}>
              {underReviewCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setStatusFilter('Resolved')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 ${
              statusFilter === 'Resolved'
                ? 'bg-[#203D32] text-white shadow-xs'
                : 'bg-[#F7F7F3] text-[#727A73] hover:text-[#202722]'
            }`}
          >
            Resolved ({resolvedCount})
          </button>

          <button
            type="button"
            onClick={() => setStatusFilter('Dismissed')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 ${
              statusFilter === 'Dismissed'
                ? 'bg-gray-700 text-white shadow-xs'
                : 'bg-[#F7F7F3] text-[#727A73] hover:text-[#202722]'
            }`}
          >
            Dismissed ({dismissedCount})
          </button>
        </div>
      </div>

      {/* ————— 3. REPORTS LIST ————— */}
      <div className="space-y-4">
        {filteredReports.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-[#F0EBE2] shadow-xs">
            <CheckCircle2 className="size-10 text-[#284B3C] mx-auto mb-3 opacity-70" />
            <h2 className="font-['Allerta_Stencil',sans-serif] text-base text-[#202722]">
              No reports match your filters
            </h2>
            <p className="text-xs text-[#727A73] mt-1">
              Try adjusting your search query, status tab, or category selector.
            </p>
          </div>
        ) : (
          filteredReports.map((report) => {
            const relatedStay = stays.find((s) => s.id === report.stayId)

            return (
              <div
                key={report.id}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-[#F0EBE2] shadow-xs hover:border-[#284B3C]/30 transition-all space-y-4"
              >
                {/* Top Row: Category, Date, Status */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#F0EBE2]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F0EBE2] text-[#202722] border border-[#F0EBE2]">
                      {report.category}
                    </span>

                    <span className="text-xs text-[#727A73] flex items-center gap-1">
                      <Clock className="size-3 text-[#727A73]" />
                      {report.date}
                    </span>

                    <span className="text-xs text-[#727A73]">
                      Reporter: <strong className="text-[#202722]">{report.reporterName}</strong>
                    </span>
                  </div>

                  {/* Status Pill */}
                  <span
                    className={`self-start sm:self-auto px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                      report.status === 'New'
                        ? 'bg-amber-100 text-amber-800 border border-amber-200'
                        : report.status === 'Under Review'
                        ? 'bg-[#E8EFE8] text-[#284B3C] border border-[#284B3C]/20'
                        : report.status === 'Resolved'
                        ? 'bg-[#284B3C] text-white'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {report.status}
                  </span>
                </div>

                {/* Middle Section: Associated Property & Description */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Report Narrative (8 cols) */}
                  <div className="lg:col-span-8 space-y-3">
                    {report.stayName && (
                      <div className="flex items-center gap-2">
                        <Building2 className="size-4 text-[#284B3C] shrink-0" />
                        <h2 className="font-['Allerta_Stencil',sans-serif] text-base text-[#202722]">
                          {report.stayName}
                        </h2>
                        {relatedStay && (
                          <span className="text-xs text-[#727A73]">
                            ({relatedStay.area} • {relatedStay.distance} km from MRU)
                          </span>
                        )}
                      </div>
                    )}

                    <p className="text-sm text-[#202722] font-medium leading-relaxed bg-[#F7F7F3] p-4 rounded-2xl border border-[#F0EBE2]">
                      "{report.description}"
                    </p>

                    {/* Admin Resolution & Notes if present */}
                    {report.adminNotes && (
                      <div className="p-3.5 rounded-2xl bg-[#E8EFE8]/50 border border-[#284B3C]/10 text-xs space-y-1">
                        <span className="font-bold text-[#284B3C] uppercase tracking-wider text-[10.5px] block">
                          Administrator Notes & Follow-up:
                        </span>
                        <p className="text-[#202722] leading-relaxed">{report.adminNotes}</p>
                        {report.actionTaken && (
                          <p className="text-[11px] text-[#727A73] pt-0.5">
                            Action taken: <strong className="text-[#202722]">{report.actionTaken}</strong>
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Actions & Links Column (4 cols) */}
                  <div className="lg:col-span-4 flex flex-col gap-2.5 pt-1 lg:border-l lg:border-[#F0EBE2] lg:pl-6">
                    {relatedStay && (
                      <Link
                        to={`/property/${relatedStay.id}`}
                        target={settings.autoOpenPreviews ? '_blank' : undefined}
                        rel="noreferrer"
                        className="inline-flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#F7F7F3] hover:bg-[#F0EBE2] text-xs font-bold text-[#202722] border border-[#F0EBE2] transition-colors"
                      >
                        <span className="truncate">View Listing</span>
                        <ExternalLink className="size-3.5 text-[#727A73]" />
                      </Link>
                    )}

                    {report.status !== 'Resolved' && report.status !== 'Dismissed' && (
                      <>
                        {report.status === 'New' && (
                          <button
                            type="button"
                            onClick={() => handleOpenAction(report, 'review')}
                            className="w-full text-center px-4 py-2.5 rounded-xl bg-[#E8EFE8] text-[#284B3C] hover:bg-[#284B3C] hover:text-white text-xs font-bold transition-all shadow-xs"
                          >
                            Mark Under Review
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => handleOpenAction(report, 'resolve')}
                          className="w-full text-center px-4 py-2.5 rounded-xl bg-[#284B3C] text-white hover:bg-[#203D32] text-xs font-bold transition-all shadow-xs"
                        >
                          Resolve Report
                        </button>

                        <button
                          type="button"
                          onClick={() => handleOpenAction(report, 'dismiss')}
                          className="w-full text-center px-4 py-2.5 rounded-xl bg-white border border-[#F0EBE2] text-[#727A73] hover:text-[#202722] hover:bg-[#F7F7F3] text-xs font-bold transition-all"
                        >
                          Dismiss with Reason
                        </button>
                      </>
                    )}

                    {(report.status === 'Resolved' || report.status === 'Dismissed') && (
                      <button
                        type="button"
                        onClick={() => handleOpenAction(report, 'review')}
                        className="w-full text-center px-4 py-2 rounded-xl bg-[#F7F7F3] text-[#727A73] hover:text-[#202722] text-xs font-semibold transition-all"
                      >
                        Update Notes
                      </button>
                    )}
                  </div>

                </div>
              </div>
            )
          })
        )}
      </div>

      {/* ————— 4. ACTION MODAL (Review / Resolve / Dismiss) ————— */}
      {activeReport && actionType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#202722]/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl border border-[#F0EBE2] shadow-2xl max-w-lg w-full p-6 sm:p-8 space-y-5 animate-scale-up">
            
            <div className="flex items-start justify-between">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold uppercase tracking-wider bg-[#F0EBE2] text-[#D97757]">
                  Report #{activeReport.id} • {actionType}
                </span>
                <h3 className="font-['Allerta_Stencil',sans-serif] text-xl text-[#202722] mt-1">
                  {activeReport.stayName || 'Platform Feedback'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveReport(null)
                  setActionType(null)
                }}
                className="p-1.5 rounded-full text-[#727A73] hover:bg-[#F7F7F3]"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#F7F7F3] border border-[#F0EBE2] text-xs space-y-1">
              <span className="text-[11px] font-bold uppercase text-[#727A73] block">
                Issue Reported by {activeReport.reporterName}:
              </span>
              <p className="text-[#202722] italic font-medium leading-relaxed">
                "{activeReport.description}"
              </p>
            </div>

            <form onSubmit={handleSubmitAction} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#202722] block mb-1">
                  {actionType === 'resolve'
                    ? 'Resolution Rationale & Remediation Details *'
                    : actionType === 'dismiss'
                    ? 'Reason for Dismissing Report *'
                    : 'Investigation Notes'}
                </label>
                <textarea
                  rows={4}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder={
                    actionType === 'resolve'
                      ? 'e.g. Host contacted and confirmed Sunday meal schedule adjusted. Dining description corrected on listing.'
                      : actionType === 'dismiss'
                      ? 'e.g. Issue was investigated on-site; pricing matches the approved hostel tariff card.'
                      : 'e.g. Outreach email sent to property owner; waiting for proof of occupancy.'
                  }
                  className="w-full text-xs font-medium p-3.5 rounded-xl border border-[#F0EBE2] bg-[#F7F7F3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#284B3C]/20 leading-relaxed"
                  required={actionType === 'resolve' || actionType === 'dismiss'}
                />
              </div>

              {actionType === 'resolve' && (
                <div>
                  <label className="text-xs font-bold text-[#202722] block mb-1">
                    Action Taken Summary
                  </label>
                  <input
                    type="text"
                    value={actionTakenNote}
                    onChange={(e) => setActionTakenNote(e.target.value)}
                    placeholder="e.g. Updated listing pricing · Replaced gallery photograph"
                    className="w-full text-xs font-medium px-3.5 py-2.5 rounded-xl border border-[#F0EBE2] bg-[#F7F7F3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#284B3C]/20"
                  />
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#F0EBE2]">
                <button
                  type="button"
                  onClick={() => {
                    setActiveReport(null)
                    setActionType(null)
                  }}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-[#727A73] hover:bg-[#F7F7F3]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold text-white shadow-xs transition-all ${
                    actionType === 'resolve'
                      ? 'bg-[#284B3C] hover:bg-[#203D32]'
                      : actionType === 'dismiss'
                      ? 'bg-gray-700 hover:bg-gray-800'
                      : 'bg-[#202722] hover:bg-black'
                  }`}
                >
                  {actionType === 'resolve'
                    ? 'Resolve Report'
                    : actionType === 'dismiss'
                    ? 'Dismiss Report'
                    : 'Save & Mark Under Review'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </div>
  )
}

