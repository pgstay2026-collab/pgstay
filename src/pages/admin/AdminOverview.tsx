import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Building2,
  AlertCircle,
  CheckCircle2,
  Plus,
  ArrowRight,
  Sparkles,
  Footprints,
  IndianRupee,
  ShieldAlert,
  ShieldCheck,
  Clock,
  ExternalLink,
  ChevronRight,
  Eye,
} from 'lucide-react'
import { useStays, useAdminActivities, useReportsData } from '../../utils/staysStore'
import { BrushstrokeAccent } from '../../components/common/BrushstrokeAccent'

export default function AdminOverview() {
  const navigate = useNavigate()
  const [stays, , , setStayStatus] = useStays()
  const activities = useAdminActivities()
  const { reports } = useReportsData()

  // Derive meaningful metrics from data
  const totalCount = stays.length
  const publishedCount = stays.filter((s) => s.status === 'Published').length
  const pendingCount = stays.filter((s) => s.status === 'Pending Review').length
  const draftCount = stays.filter((s) => s.status === 'Draft').length
  const needsAttention = stays.filter((s) => s.status === 'Pending Review' || s.status === 'Draft')
  const activeReports = reports.filter((r) => r.status === 'New' || r.status === 'Under Review')

  const avgPrice = Math.round(
    stays.reduce((acc, s) => acc + s.price, 0) / (totalCount || 1)
  )

  const closestDistance = stays.length > 0 ? Math.min(...stays.map((s) => s.distance)) : 0

  return (
    <div className="space-y-10">
      
      {/* ————— 1. WELCOME MASTHEAD ————— */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#F0EBE2] pb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8EFE8] text-[#284B3C] text-[11px] font-bold tracking-widest uppercase mb-3">
            <Sparkles size={12} className="text-[#284B3C]" />
            <span>Campus Operations Console</span>
          </div>

          <h1 className="font-['Allerta_Stencil',sans-serif] text-3xl sm:text-4xl text-[#202722] tracking-tight">
            Residency <span className="relative inline-block text-[#284B3C]">
              Operations
              <BrushstrokeAccent
                variant="underline"
                color="coral"
                className="absolute -bottom-2 left-0 w-full h-3"
              />
            </span>
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-[#727A73] max-w-xl">
            Live catalog oversight, verification queue, and property management for MRU Hyderabad campus.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
          <Link
            to="/admin/verification"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#284B3C]/20 bg-[#E8EFE8] text-[#284B3C] text-xs font-bold hover:bg-[#284B3C] hover:text-white transition-all shadow-xs"
          >
            <ShieldCheck size={14} />
            <span>Verification Queue</span>
          </Link>

          <Link
            to="/admin/reports"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#F0EBE2] bg-white text-[#202722] text-xs font-bold hover:border-[#D97757]/40 shadow-xs transition-all"
          >
            <AlertCircle size={14} className="text-[#D97757]" />
            <span>Reports & Feedback</span>
          </Link>

          <Link
            to="/admin/properties?action=new"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#284B3C] text-white text-xs font-bold hover:bg-[#203D32] transition-colors shadow-sm"
          >
            <Plus size={14} />
            <span>Add Property</span>
          </Link>
        </div>
      </section>

      {/* ————— 2. MEANINGFUL METRICS (Unified Editorial Panel) ————— */}
      <section aria-label="Key directory metrics" className="bg-white rounded-3xl border border-[#F0EBE2] shadow-xs overflow-hidden">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#F0EBE2]">
          
          <div className="p-6">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#727A73] block mb-1">
              Total Catalog
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-['Allerta_Stencil',sans-serif] text-3xl sm:text-4xl text-[#202722]">
                {totalCount}
              </span>
              <span className="text-xs text-[#727A73]">properties</span>
            </div>
            <span className="mt-2 inline-block text-[11px] font-semibold text-[#284B3C]">
              4 campus zones
            </span>
          </div>

          <div className="p-6">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#727A73] block mb-1">
              Published & Live
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-['Allerta_Stencil',sans-serif] text-3xl sm:text-4xl text-[#284B3C]">
                {publishedCount}
              </span>
              <span className="text-xs text-[#727A73]">on student app</span>
            </div>
            <span className="mt-2 inline-block text-[11px] font-semibold text-[#284B3C]">
              Discoverable on Explore
            </span>
          </div>

          <div className="p-6">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#727A73] block mb-1">
              Pending Attention
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-['Allerta_Stencil',sans-serif] text-3xl sm:text-4xl text-[#D97757]">
                {pendingCount + draftCount}
              </span>
              <span className="text-xs text-[#727A73]">review / draft</span>
            </div>
            <span className="mt-2 inline-block text-[11px] font-semibold text-[#D97757]">
              {pendingCount} awaiting verification
            </span>
          </div>

          <div className="p-6">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#727A73] block mb-1">
              Average Student Rent
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-['Allerta_Stencil',sans-serif] text-3xl sm:text-4xl text-[#202722]">
                ₹{avgPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-[#727A73]">/ mo</span>
            </div>
            <span className="mt-2 inline-block text-[11px] font-semibold text-[#727A73]">
              Closest: {closestDistance} km from gate
            </span>
          </div>

        </div>

        {/* Integrated Operational Alerts Banner */}
        {activeReports.length > 0 && (
          <div className="bg-[#F0EBE2]/70 px-6 py-3.5 border-t border-[#F0EBE2] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-[#202722]">
              <AlertCircle size={15} className="text-[#D97757] shrink-0" />
              <span>
                <strong>{activeReports.length} Active Student Grievances:</strong> Require investigation regarding listing accuracy or pricing.
              </span>
            </div>
            <Link
              to="/admin/reports"
              className="inline-flex items-center gap-1 font-bold text-[#D97757] hover:underline shrink-0"
            >
              <span>Inspect Reports</span>
              <ArrowRight size={12} />
            </Link>
          </div>
        )}
      </section>

      {/* ————— 3. LISTINGS NEEDING ATTENTION (Action-Driven Section) ————— */}
      <section aria-label="Listings needing attention" className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle size={17} className="text-[#D97757]" />
            <h2 className="font-['Allerta_Stencil',sans-serif] text-xl text-[#202722]">
              Listings Needing Attention ({needsAttention.length})
            </h2>
          </div>

          <Link
            to="/admin/properties"
            className="text-xs font-bold text-[#284B3C] hover:underline"
          >
            View all properties →
          </Link>
        </div>

        {needsAttention.length === 0 ? (
          <div className="p-6 rounded-3xl bg-white border border-[#F0EBE2] text-center text-xs text-[#727A73]">
            <CheckCircle2 size={24} className="mx-auto text-[#284B3C] mb-2" />
            <p className="font-bold text-[#202722]">All listings are published and verified.</p>
            <p className="mt-0.5">No pending reviews or unfinished drafts in the queue.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {needsAttention.map((stay) => {
              const isPending = stay.status === 'Pending Review'

              return (
                <div
                  key={stay.id}
                  className="rounded-3xl bg-white border border-[#F0EBE2] p-5 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          isPending
                            ? 'bg-[#F0EBE2] text-[#D97757]'
                            : 'bg-[#F7F7F3] text-[#727A73]'
                        }`}
                      >
                        {stay.status || 'Draft'}
                      </span>

                      <span className="text-[11px] font-semibold text-[#727A73]">
                        {stay.distance} km from MRU
                      </span>
                    </div>

                    <h3 className="font-['Allerta_Stencil',sans-serif] text-lg text-[#202722] mt-2">
                      {stay.name}
                    </h3>

                    <p className="text-xs text-[#727A73] mt-0.5">
                      {stay.area} • {stay.type} • Starting ₹{stay.price.toLocaleString('en-IN')}/mo
                    </p>

                    <p className="text-xs text-[#727A73] mt-2.5 bg-[#F7F7F3] p-2.5 rounded-xl border border-[#F0EBE2]">
                      {isPending
                        ? 'Host submitted room tiers and meal plans. Needs distance and caretaker review before publishing.'
                        : 'Listing draft saved. Add photos and caretaker phone number to submit.'}
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-[#F0EBE2] flex items-center justify-between gap-2">
                    <Link
                      to={`/property/${stay.id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#727A73] hover:text-[#202722]"
                    >
                      <Eye size={13} />
                      <span>Preview</span>
                    </Link>

                    <div className="flex items-center gap-2">
                      {isPending ? (
                        <Link
                          to="/admin/verification"
                          className="px-3 py-1.5 rounded-full bg-[#284B3C] text-white text-xs font-bold hover:bg-[#203D32] transition-colors"
                        >
                          Audit & Verify
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setStayStatus(stay.id, 'Published')}
                          className="px-3 py-1.5 rounded-full bg-[#284B3C] text-white text-xs font-bold hover:bg-[#203D32] transition-colors"
                        >
                          Publish Live
                        </button>
                      )}

                      <Link
                        to={`/admin/properties?edit=${stay.id}`}
                        className="px-3 py-1.5 rounded-full border border-[#F0EBE2] bg-white text-xs font-bold text-[#202722] hover:border-[#284B3C]/40"
                      >
                        Edit Details
                      </Link>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      {/* ————— 4. RECENT ADMINISTRATIVE ACTIVITY & SYSTEM HEALTH ————— */}
      <section aria-label="Recent activity" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Activity Feed (8 Cols) */}
        <div className="lg:col-span-8 rounded-3xl bg-white border border-[#F0EBE2] p-6 sm:p-7 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-[#F0EBE2]">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-[#284B3C]" />
              <h3 className="font-['Allerta_Stencil',sans-serif] text-lg text-[#202722]">
                Recent Operational Activity
              </h3>
            </div>
            <span className="text-[11px] font-bold text-[#727A73]">Live Session Log</span>
          </div>

          <div className="mt-5 space-y-4">
            {activities.slice(0, 5).map((act) => (
              <div
                key={act.id}
                className="flex items-start gap-3.5 pb-3.5 border-b border-[#F0EBE2] last:border-0 last:pb-0"
              >
                <div className="size-2 rounded-full bg-[#284B3C] mt-1.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-bold text-[#202722] truncate">
                      {act.stayName}
                    </span>
                    <span className="text-[10px] text-[#727A73] shrink-0">{act.timestamp}</span>
                  </div>
                  <p className="text-xs text-[#727A73] mt-0.5">{act.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Operational Shortcuts & Campus Rent Curve (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Visual Campus Rent vs Distance Distribution */}
          <div className="rounded-3xl bg-white border border-[#F0EBE2] p-5 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#F0EBE2]">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#284B3C]">
                Market Rent vs Distance Curve
              </span>
              <span className="text-[10px] font-semibold text-[#727A73]">MRU Sector</span>
            </div>

            <div className="mt-4">
              <svg viewBox="0 0 280 130" className="w-full h-32 overflow-visible">
                {/* Grid guidelines */}
                <line x1="30" y1="20" x2="270" y2="20" stroke="#F0EBE2" strokeDasharray="3 3" />
                <line x1="30" y1="60" x2="270" y2="60" stroke="#F0EBE2" strokeDasharray="3 3" />
                <line x1="30" y1="100" x2="270" y2="100" stroke="#F0EBE2" />

                {/* Y Axis Labels */}
                <text x="25" y="23" textAnchor="end" fontSize="8" fill="#727A73" fontWeight="bold">₹12k</text>
                <text x="25" y="63" textAnchor="end" fontSize="8" fill="#727A73" fontWeight="bold">₹8k</text>
                <text x="25" y="103" textAnchor="end" fontSize="8" fill="#727A73" fontWeight="bold">₹4k</text>

                {/* X Axis Labels */}
                <text x="40" y="115" textAnchor="middle" fontSize="8" fill="#727A73">0.3km</text>
                <text x="140" y="115" textAnchor="middle" fontSize="8" fill="#727A73">1.5km</text>
                <text x="240" y="115" textAnchor="middle" fontSize="8" fill="#727A73">3.0km</text>

                {/* Data Points */}
                {stays.map((s, idx) => {
                  // Normalize distance 0.2km to 3.0km -> x: 40 to 250
                  const x = 40 + Math.min(210, Math.max(0, ((s.distance - 0.2) / 2.8) * 210))
                  // Normalize price 5000 to 14000 -> y: 100 down to 20
                  const y = 100 - Math.min(80, Math.max(0, ((s.price - 4000) / 10000) * 80))
                  const isPending = s.status === 'Pending Review'

                  return (
                    <g key={s.id} className="group cursor-pointer">
                      <circle
                        cx={x}
                        cy={y}
                        r={isPending ? 5 : 4}
                        fill={isPending ? '#D97757' : '#284B3C'}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                        className="transition-transform group-hover:scale-150"
                      />
                    </g>
                  )
                })}
              </svg>

              <div className="mt-2 flex items-center justify-between text-[10.5px] text-[#727A73]">
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[#284B3C]" />
                  <span>Published Stays</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[#D97757]" />
                  <span>Pending Audit</span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-[#E8EFE8]/70 border border-[#284B3C]/15 p-5 space-y-3">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#284B3C]">
              MRU Campus Scope
            </span>
            <h4 className="font-['Allerta_Stencil',sans-serif] text-base text-[#202722]">
              Campus Zone Boundaries
            </h4>
            <p className="text-xs text-[#727A73] leading-relaxed">
              Properties calibrated for walking and local transport around Gate 1, Gate 2, Maisammaguda, and Surajkund Road.
            </p>
            <div className="pt-1">
              <Link
                to="/explore"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#284B3C] hover:underline"
              >
                <span>Preview Student Explore Feed</span>
                <ExternalLink size={12} />
              </Link>
            </div>
          </div>
        </div>

      </section>

    </div>
  )
}

