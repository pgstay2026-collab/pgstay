import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  BedDouble,
  IndianRupee,
  MapPin,
  Plus,
  Scale,
  Star,
  Trash2,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import { type Stay } from '../../data/stays'
import { useStays } from '../../utils/staysStore'
import { useComparedStays, MAX_COMPARE } from '../../utils/compareStays'
import { useNearbyStays } from '../../utils/geoLocation'
import { useAuthSession } from '../../utils/authSession'
import { AuthGateOverlay } from '../../components/common/AuthGateOverlay'

export default function CompareView() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuthSession()
  const [rawStays] = useStays()
  const { nearbyStays: stays } = useNearbyStays(rawStays)
  const [comparedIds, toggleCompare, , clearCompare] = useComparedStays()
  const [isPickerOpen, setIsPickerOpen] = useState(false)

  const comparedStays = useMemo(() => {
    return comparedIds
      .map((id) => stays.find((s) => s.id === id))
      .filter((s): s is Stay => Boolean(s))
  }, [comparedIds, stays])

  const count = comparedStays.length

  // Best value: lowest monthly price among compared stays
  const bestValueId = useMemo(() => {
    if (comparedStays.length < 2) return null
    return comparedStays.reduce((best, cur) =>
      cur.price < best.price ? cur : best
    ).id
  }, [comparedStays])

  const availableToAdd = useMemo(() => {
    return stays.filter(
      (s) =>
        (!s.status || s.status === 'Published') && !comparedIds.includes(s.id)
    )
  }, [comparedIds, stays])

  const handleAddStay = (id: string) => {
    if (comparedIds.length >= MAX_COMPARE) return
    toggleCompare(id)
    setIsPickerOpen(false)
  }

  return (
    <div className="relative min-h-[calc(100vh-76px)] overflow-hidden bg-[#F7F7F3] text-[#1C2E24]">
      {/* Subtle architectural skyline & sage wash top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-0 h-64 w-[480px] rounded-bl-full bg-[#E3ECE5]/60"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 360 140"
        fill="none"
        className="pointer-events-none absolute right-6 top-2 hidden h-36 w-auto opacity-25 lg:block"
      >
        <path d="M0 130C90 105 220 105 360 130V140H0V130Z" fill="#9AB0A1" />
        <rect x="135" y="70" width="26" height="60" fill="#8EA696" />
        <rect x="170" y="48" width="32" height="82" fill="#7B9684" />
        <rect x="210" y="60" width="24" height="70" fill="#92AA9A" />
        <rect x="242" y="38" width="34" height="92" fill="#708C79" />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E1EAE2] px-3.5 py-1 text-[12px] font-bold text-[#223D2F]">
              <Scale size={13} />
              <span>
                {count} {count === 1 ? 'Stay' : 'Stays'} Selected
              </span>
            </div>
            <h1 className="mt-3 font-sans text-[1.9rem] font-extrabold tracking-[-0.025em] text-[#1C2E24] sm:text-[2.4rem]">
              Compare your shortlisted stays
            </h1>
            <p className="mt-1 text-[14.5px] text-[#4F5D55]">
              See the key details side by side and choose the best one for you.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {count < MAX_COMPARE && (
              <button
                type="button"
                onClick={() => setIsPickerOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#223D2F] px-4 py-2 text-[12.5px] font-bold text-white transition-all hover:bg-[#192F24] active:scale-[0.98]"
              >
                <Plus size={14} />
                <span>Add Stay</span>
              </button>
            )}
            {count > 0 && (
              <button
                type="button"
                onClick={clearCompare}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE5DD] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#1C2E24] transition-colors hover:bg-[#F2F6F3] active:scale-[0.98]"
              >
                <Trash2 size={13} className="text-[#5C6A62]" />
                <span>Clear All</span>
              </button>
            )}
          </div>
        </div>

        {/* Empty State */}
        {count === 0 ? (
          <div className="mt-10 rounded-3xl border border-[#E5EAE6] bg-white p-12 text-center shadow-xs">
            <Scale size={32} className="mx-auto text-[#7B8880]" />
            <h2 className="mt-3 text-xl font-extrabold text-[#1C2E24]">
              No stays selected to compare
            </h2>
            <p className="mt-1 text-[14px] text-[#5C6A62]">
              Pick up to {MAX_COMPARE} hostels or PGs to compare rent, distance, and food side by side.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setIsPickerOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#223D2F] px-5 py-2.5 text-[13px] font-bold text-white hover:bg-[#192F24]"
              >
                <Plus size={15} />
                <span>Pick Stays</span>
              </button>
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCE5DD] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#1C2E24] hover:bg-[#F2F6F3]"
              >
                <span>Browse All Stays</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            {/* Top Cards Row */}
            <div
              className={`grid grid-cols-1 gap-5 ${
                count === 1
                  ? 'md:grid-cols-1 max-w-md'
                  : count === 2
                    ? 'md:grid-cols-2'
                    : 'md:grid-cols-3'
              }`}
            >
              {comparedStays.map((stay) => {
                const isBest = stay.id === bestValueId
                return (
                  <div
                    key={stay.id}
                    onClick={() => navigate(`/property/${stay.id}`)}
                    className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl bg-white p-3.5 transition-all duration-300 hover:-translate-y-0.5 ${
                      isBest
                        ? 'border-2 border-[#223D2F] shadow-[0_16px_40px_-14px_rgba(34,61,47,0.22)]'
                        : 'border border-[#E5EAE6] shadow-xs hover:shadow-md'
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-2xl">
                      <img
                        src={stay.image}
                        alt={stay.name}
                        className="aspect-[16/9.5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      {isBest && (
                        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#223D2F] px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                          <Star size={11} className="fill-white" />
                          Best Value
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleCompare(stay.id)
                        }}
                        aria-label={`Remove ${stay.name} from compare`}
                        className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs transition-colors hover:bg-black/65"
                      >
                        <X size={14} />
                      </button>
                    </div>

                    <div className="px-1.5 pb-1 pt-3.5">
                      <h2 className="truncate text-[16px] font-extrabold text-[#1C2E24]">
                        {stay.name}
                      </h2>
                      <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-[#5C6A62]">
                        <MapPin size={13} className="shrink-0 text-[#223D2F]" />
                        <span className="truncate">
                          {stay.area} • {stay.distance} km
                        </span>
                      </p>

                      <div className="mt-2.5 flex items-baseline justify-between gap-2">
                        <p className="flex items-center gap-1 text-[12.5px] text-[#5C6A62]">
                          <Star
                            size={13}
                            className="fill-[#EAB308] text-[#EAB308]"
                          />
                          <span className="font-bold text-[#1C2E24]">
                            {stay.rating}
                          </span>
                          <span>({stay.reviews})</span>
                        </p>
                        <p className="text-[17px] font-extrabold text-[#1C2E24]">
                          ₹{stay.price.toLocaleString('en-IN')}
                          <span className="text-[11.5px] font-medium text-[#5C6A62]">
                            {' '}
                            /mo
                          </span>
                        </p>
                      </div>

                      <div className="mt-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3EE] px-3 py-1 text-[11.5px] font-semibold text-[#223D2F]">
                          <BedDouble size={13} />
                          <span>Single / Sharing</span>
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Comparison Details (Gated until logged in) */}
            <AuthGateOverlay
              isAuthenticated={isAuthenticated}
              title="Sign in to unlock full comparison"
              description="Log in or sign up to compare monthly deposits, Wi-Fi speeds, commute times, and meal plans side by side."
              redirectTo="/compare"
            >
              {/* Mobile-Native Stacked Comparison (320px–767px, zero horizontal scroll) */}
              <div className="space-y-4 md:hidden">
              {[
                {
                  title: 'Monthly Cost',
                  icon: IndianRupee,
                  render: (s: Stay) => `₹${s.price.toLocaleString('en-IN')}/mo · ₹5k deposit`,
                },
                {
                  title: 'Room & Facilities',
                  icon: BedDouble,
                  render: (s: Stay) => `${s.roomOptions} · ${s.wifi.split(' ').slice(0, 2).join(' ')} Wi-Fi`,
                },
                {
                  title: 'Getting to Campus',
                  icon: MapPin,
                  render: (s: Stay) => `${s.distance} km · ~${s.commute.walkMinutes} min walk`,
                },
                {
                  title: 'Food & Meals',
                  icon: UtensilsCrossed,
                  render: (s: Stay) => s.food,
                },
              ].map(({ title, icon: Icon, render }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-[#E5EAE6] bg-white p-4 shadow-xs"
                >
                  <div className="flex items-center gap-2 border-b border-[#EDF1EE] pb-2.5">
                    <div className="flex size-7 items-center justify-center rounded-lg bg-[#EEF3EE] text-[#223D2F]">
                      <Icon size={14} />
                    </div>
                    <h3 className="text-[13px] font-extrabold text-[#1C2E24]">
                      {title}
                    </h3>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    {comparedStays.map((stay) => {
                      const isBest = stay.id === bestValueId
                      return (
                        <div
                          key={stay.id}
                          className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2 ${
                            isBest ? 'bg-[#EEF5EF]' : 'bg-[#FAFBF9]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="truncate text-[12px] font-bold text-[#1C2E24]">
                              {stay.name}
                            </p>
                            <p className="text-[12px] font-medium text-[#4F5D55]">
                              {render(stay)}
                            </p>
                          </div>
                          {isBest && (
                            <span className="shrink-0 rounded-full bg-[#223D2F] px-2 py-0.5 text-[10px] font-bold text-white">
                              Best
                            </span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Side-by-Side Comparison Matrix (md+) */}
            <div className="hidden overflow-x-auto rounded-3xl border border-[#E5EAE6] bg-white shadow-xs md:block">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <tbody>
                  {/* Row 1: Monthly Cost */}
                  <tr className="border-b border-[#EDF1EE]">
                    <th className="w-[220px] px-6 py-5 align-middle">
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF3EE] text-[#223D2F]">
                          <IndianRupee size={16} />
                        </div>
                        <div>
                          <p className="text-[13.5px] font-extrabold text-[#1C2E24]">
                            Monthly Cost
                          </p>
                          <p className="text-[11.5px] font-medium text-[#78867E]">
                            Rent + Deposit
                          </p>
                        </div>
                      </div>
                    </th>
                    {comparedStays.map((stay) => {
                      const isBest = stay.id === bestValueId
                      return (
                        <td
                          key={stay.id}
                          className={`px-6 py-5 align-middle ${
                            isBest ? 'bg-[#EEF5EF]/75' : ''
                          }`}
                        >
                          <p className="text-[15px] font-extrabold text-[#1C2E24]">
                            ₹{stay.price.toLocaleString('en-IN')} / month
                          </p>
                          <p className="mt-0.5 text-[12px] text-[#5C6A62]">
                            ₹5,000 deposit • Utilities: Included
                          </p>
                        </td>
                      )
                    })}
                  </tr>

                  {/* Row 2: Room & Facilities */}
                  <tr className="border-b border-[#EDF1EE]">
                    <th className="px-6 py-5 align-middle">
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF3EE] text-[#223D2F]">
                          <BedDouble size={16} />
                        </div>
                        <div>
                          <p className="text-[13.5px] font-extrabold text-[#1C2E24]">
                            Room &amp; Facilities
                          </p>
                          <p className="text-[11.5px] font-medium text-[#78867E]">
                            Sharing &amp; Amenities
                          </p>
                        </div>
                      </div>
                    </th>
                    {comparedStays.map((stay) => {
                      const isBest = stay.id === bestValueId
                      return (
                        <td
                          key={stay.id}
                          className={`px-6 py-5 align-middle ${
                            isBest ? 'bg-[#EEF5EF]/75' : ''
                          }`}
                        >
                          <p className="text-[14px] font-bold text-[#1C2E24]">
                            {stay.roomOptions}
                          </p>
                          <p className="mt-0.5 text-[12px] text-[#5C6A62]">
                            AC • {stay.wifi.split(' ').slice(0, 2).join(' ')} Wi-Fi • {stay.bathroom}
                          </p>
                        </td>
                      )
                    })}
                  </tr>

                  {/* Row 3: Getting to Campus */}
                  <tr className="border-b border-[#EDF1EE]">
                    <th className="px-6 py-5 align-middle">
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF3EE] text-[#223D2F]">
                          <MapPin size={16} />
                        </div>
                        <div>
                          <p className="text-[13.5px] font-extrabold text-[#1C2E24]">
                            Getting to Campus
                          </p>
                          <p className="text-[11.5px] font-medium text-[#78867E]">
                            Distance &amp; Time
                          </p>
                        </div>
                      </div>
                    </th>
                    {comparedStays.map((stay) => {
                      const isBest = stay.id === bestValueId
                      return (
                        <td
                          key={stay.id}
                          className={`px-6 py-5 align-middle ${
                            isBest ? 'bg-[#EEF5EF]/75' : ''
                          }`}
                        >
                          <p className="text-[14px] font-bold text-[#1C2E24]">
                            {stay.distance} km • ~{stay.commute.walkMinutes} min walk
                          </p>
                        </td>
                      )
                    })}
                  </tr>

                  {/* Row 4: Food */}
                  <tr className="border-b border-[#EDF1EE]">
                    <th className="px-6 py-5 align-middle">
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF3EE] text-[#223D2F]">
                          <UtensilsCrossed size={16} />
                        </div>
                        <div>
                          <p className="text-[13.5px] font-extrabold text-[#1C2E24]">
                            Food
                          </p>
                          <p className="text-[11.5px] font-medium text-[#78867E]">
                            Meal Plan
                          </p>
                        </div>
                      </div>
                    </th>
                    {comparedStays.map((stay) => {
                      const isBest = stay.id === bestValueId
                      return (
                        <td
                          key={stay.id}
                          className={`px-6 py-5 align-middle ${
                            isBest ? 'bg-[#EEF5EF]/75' : ''
                          }`}
                        >
                          <p className="text-[14px] font-bold text-[#1C2E24]">
                            {stay.food}
                          </p>
                        </td>
                      )
                    })}
                  </tr>

                  {/* Row 5: Action Buttons */}
                  <tr>
                    <th className="px-6 py-5" />
                    {comparedStays.map((stay) => {
                      const isBest = stay.id === bestValueId
                      return (
                        <td
                          key={stay.id}
                          className={`px-6 py-5 ${
                            isBest ? 'bg-[#EEF5EF]/75' : ''
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => navigate(`/property/${stay.id}`)}
                            className={`inline-flex w-full items-center justify-center gap-2 rounded-full py-2.5 px-5 text-[13px] font-bold transition-all active:scale-[0.98] ${
                              isBest
                                ? 'bg-[#223D2F] text-white hover:bg-[#192F24]'
                                : 'border border-[#DCE5DD] bg-white text-[#1C2E24] hover:bg-[#F2F6F3]'
                            }`}
                          >
                            <span>View Details</span>
                            <ArrowRight size={14} />
                          </button>
                        </td>
                      )
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
            </AuthGateOverlay>
          </div>
        )}
      </div>

      {/* Add Stay Picker Modal */}
      <AnimatePresence>
        {isPickerOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPickerOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 flex max-h-[75vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-[#E5EAE6] bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#EDF1EE] px-6 py-4">
                <h2 className="text-lg font-extrabold text-[#1C2E24]">
                  Add Stay to Compare
                </h2>
                <button
                  type="button"
                  onClick={() => setIsPickerOpen(false)}
                  className="rounded-full p-1.5 text-[#5C6A62] hover:bg-[#F2F5F2]"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="divide-y divide-[#EDF1EE] overflow-y-auto p-3">
                {availableToAdd.slice(0, 15).map((stay) => (
                  <button
                    key={stay.id}
                    type="button"
                    onClick={() => handleAddStay(stay.id)}
                    className="flex w-full items-center justify-between gap-3 rounded-2xl p-3 text-left transition-colors hover:bg-[#F7F7F3]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={stay.image}
                        alt={stay.name}
                        className="size-12 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-bold text-[#1C2E24]">
                          {stay.name}
                        </p>
                        <p className="text-[12px] text-[#5C6A62]">
                          {stay.distance} km · ₹{stay.price.toLocaleString('en-IN')}/mo
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#EEF3EE] px-3 py-1 text-[11.5px] font-bold text-[#223D2F]">
                      + Compare
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
