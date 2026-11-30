import { useState, useMemo, useRef, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  MapPin,
  Heart,
  ChevronDown,
  X,
  ArrowUpDown,
  RotateCcw,
  Sparkles,
  Footprints,
  Utensils,
  ArrowRight,
  SlidersHorizontal,
  Lock,
} from 'lucide-react'
import { type Stay, type StayType } from '../../data/stays'
import { useStays } from '../../utils/staysStore'
import { useSavedStays } from '../../utils/savedStays'
import { useNearbyStays } from '../../utils/geoLocation'
import { useAuthSession } from '../../utils/authSession'
import { BrushstrokeAccent } from '../../components/common/BrushstrokeAccent'

type BudgetFilter = 'all' | 'under-7500' | '7500-10000' | 'above-10000'
type SortOption = 'distance' | 'price-asc' | 'price-desc' | 'rating'
type SharingFilter = 'all' | 'single' | 'double' | 'triple'
type FoodFilter = 'all' | '3-meals' | 'breakfast-dinner'

const TYPE_OPTIONS: Array<{ label: string; value: 'all' | StayType }> = [
  { label: 'All Stays', value: 'all' },
  { label: 'Hostels', value: 'Hostel' },
  { label: 'PGs', value: 'PG' },
  { label: 'Co-living', value: 'Co-living' },
]

const LIFESTYLE_PRESETS = [
  { id: 'all', label: 'All Stays' },
  { id: 'budget', label: 'Under ₹8,000 / mo' },
  { id: 'walking', label: 'Walk to MRU (<1 km)' },
  { id: 'meals', label: '3 Meals Included' },
  { id: 'single', label: 'Private Single Rooms' },
]

const BUDGET_OPTIONS: Array<{ label: string; value: BudgetFilter }> = [
  { label: 'Any Budget', value: 'all' },
  { label: 'Under ₹7,500', value: 'under-7500' },
  { label: '₹7,500 – ₹10,000', value: '7500-10000' },
  { label: 'Above ₹10,000', value: 'above-10000' },
]

const SHARING_OPTIONS: Array<{ label: string; value: SharingFilter }> = [
  { label: 'Any Room Format', value: 'all' },
  { label: 'Single Occupancy', value: 'single' },
  { label: 'Double Sharing', value: 'double' },
  { label: 'Triple / Multi', value: 'triple' },
]

const FOOD_OPTIONS: Array<{ label: string; value: FoodFilter }> = [
  { label: 'Any Meal Plan', value: 'all' },
  { label: '3 Meals Included', value: '3-meals' },
  { label: 'Breakfast & Dinner', value: 'breakfast-dinner' },
]

const SORT_OPTIONS: Array<{ label: string; value: SortOption }> = [
  { label: 'Nearest to MRU Gate', value: 'distance' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Highest Rated', value: 'rating' },
]

export default function ExploreView() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '')
  const [selectedType, setSelectedType] = useState<'all' | StayType>('all')
  const [selectedBudget, setSelectedBudget] = useState<BudgetFilter>('all')
  const [selectedSharing, setSelectedSharing] = useState<SharingFilter>('all')
  const [selectedFood, setSelectedFood] = useState<FoodFilter>('all')
  const [selectedSort, setSelectedSort] = useState<SortOption>('distance')
  const [activePreset, setActivePreset] = useState<string>('all')

  // Dropdown open states
  const [budgetOpen, setBudgetOpen] = useState(false)
  const [sharingOpen, setSharingOpen] = useState(false)
  const [foodOpen, setFoodOpen] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)

  const [savedIds, toggleSave] = useSavedStays()
  const { isAuthenticated } = useAuthSession()
  const [rawStays] = useStays()
  const { nearbyStays: stays } = useNearbyStays(rawStays)

  // Click outside listener for filter dropdowns
  const filterBarRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (filterBarRef.current && !filterBarRef.current.contains(event.target as Node)) {
        setBudgetOpen(false)
        setSharingOpen(false)
        setFoodOpen(false)
        setSortOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const applyPreset = (presetId: string) => {
    setActivePreset(presetId)
    if (presetId === 'all') {
      setSelectedBudget('all')
      setSelectedSharing('all')
      setSelectedFood('all')
    } else if (presetId === 'budget') {
      setSelectedBudget('under-7500')
    } else if (presetId === 'walking') {
      setSelectedSort('distance')
    } else if (presetId === 'meals') {
      setSelectedFood('3-meals')
    } else if (presetId === 'single') {
      setSelectedSharing('single')
    }
  }

  // Filter & Search Logic
  const filteredStays = useMemo(() => {
    return stays.filter((stay) => {
      // Only show published stays for students
      if (stay.status && stay.status !== 'Published') return false
      // Search query (name, area, room options)
      if (query.trim()) {
        const q = query.toLowerCase()
        const matchesName = stay.name.toLowerCase().includes(q)
        const matchesArea = stay.area.toLowerCase().includes(q)
        const matchesType = stay.type.toLowerCase().includes(q)
        if (!matchesName && !matchesArea && !matchesType) return false
      }

      // Type filter
      if (selectedType !== 'all' && stay.type !== selectedType) {
        return false
      }

      // Budget filter
      if (selectedBudget === 'under-7500' && stay.price >= 7500) return false
      if (selectedBudget === '7500-10000' && (stay.price < 7500 || stay.price > 10000)) return false
      if (selectedBudget === 'above-10000' && stay.price <= 10000) return false

      // Room sharing filter
      if (selectedSharing === 'single' && !stay.roomOptions.toLowerCase().includes('single')) return false
      if (selectedSharing === 'double' && !stay.roomOptions.toLowerCase().includes('double')) return false
      if (selectedSharing === 'triple' && !stay.roomOptions.toLowerCase().includes('triple')) return false

      // Food filter
      if (selectedFood === '3-meals' && !stay.food.toLowerCase().includes('3 meals')) return false
      if (selectedFood === 'breakfast-dinner' && !stay.food.toLowerCase().includes('breakfast')) return false

      // Preset Walking filter
      if (activePreset === 'walking' && stay.distance > 1.0) return false

      return true
    }).sort((a, b) => {
      if (selectedSort === 'price-asc') return a.price - b.price
      if (selectedSort === 'price-desc') return b.price - a.price
      if (selectedSort === 'rating') return b.rating - a.rating
      // Default: distance
      return a.distance - b.distance
    })
  }, [query, selectedType, selectedBudget, selectedSharing, selectedFood, selectedSort, activePreset])

  const hasActiveFilters =
    query.trim() !== '' ||
    selectedType !== 'all' ||
    selectedBudget !== 'all' ||
    selectedSharing !== 'all' ||
    selectedFood !== 'all' ||
    selectedSort !== 'distance' ||
    activePreset !== 'all'

  const resetFilters = () => {
    setQuery('')
    setSelectedType('all')
    setSelectedBudget('all')
    setSelectedSharing('all')
    setSelectedFood('all')
    setSelectedSort('distance')
    setActivePreset('all')
  }

  const activeBudgetLabel =
    BUDGET_OPTIONS.find((b) => b.value === selectedBudget)?.label || 'Budget'
  const activeSharingLabel =
    SHARING_OPTIONS.find((s) => s.value === selectedSharing)?.label || 'Sharing'
  const activeFoodLabel =
    FOOD_OPTIONS.find((f) => f.value === selectedFood)?.label || 'Food'
  const activeSortLabel =
    SORT_OPTIONS.find((s) => s.value === selectedSort)?.label || 'Distance'

  return (
    <div className="relative min-h-[calc(100vh-76px)] bg-[#F7F7F3] text-[#202722] selection:bg-[#E8EFE8] selection:text-[#284B3C]">
      {/* Visual Signature: Painterly subtle wash in header */}
      <div className="absolute top-0 right-0 w-[480px] h-[300px] pointer-events-none opacity-35 z-0">
        <BrushstrokeAccent variant="wash" color="sage" className="w-full h-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 pt-8 pb-24 lg:pt-12">
        {/* ————— 1. PAGE INTRODUCTION ————— */}
        <header className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8EFE8] text-[#284B3C] text-[11px] font-bold tracking-widest uppercase mb-3">
            <Sparkles className="size-3 text-[#284B3C]" />
            <span>Campus Accommodations Directory</span>
          </div>

          <h1 className="font-['Allerta_Stencil',sans-serif] text-3xl sm:text-4xl lg:text-[2.85rem] tracking-tight text-[#202722] leading-[1.12]">
            Find Your Place Near{' '}
            <span className="relative inline-block text-[#284B3C]">
              Campus.
              <BrushstrokeAccent
                variant="underline"
                color="coral"
                className="absolute -bottom-2 left-0 w-full h-3.5"
              />
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#727A73] font-normal leading-relaxed">
            Curated student hostels, verified PGs, and co-living spaces within walking distance of MRU Gate 1 and Hyderabad bus lines.
          </p>
        </header>

        {/* ————— 2. LIFESTYLE PRESETS & UNIFIED SEARCH ————— */}
        <div ref={filterBarRef} className="mt-8 space-y-4">
          
          {/* Lifestyle Quick-Picks Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {LIFESTYLE_PRESETS.map((preset) => {
              const isActive = activePreset === preset.id
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset.id)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-[#284B3C] text-[#F7F7F3] shadow-xs'
                      : 'bg-white border border-[#F0EBE2] text-[#727A73] hover:border-[#284B3C]/30 hover:text-[#202722]'
                  }`}
                >
                  {preset.label}
                </button>
              )
            })}
          </div>

          {/* Unified Search Input */}
          <div className="relative max-w-3xl">
            <div className="relative flex items-center overflow-hidden rounded-full border border-[#F0EBE2] bg-white shadow-[0_4px_20px_-8px_rgba(32,39,34,0.06)] transition-all focus-within:border-[#284B3C] focus-within:ring-2 focus-within:ring-[#284B3C]/10">
              <div className="flex pl-5 text-[#727A73]">
                <Search size={18} strokeWidth={2.2} />
              </div>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search stay by name, area (Maisammaguda, Dulapally, Kompally)..."
                className="w-full bg-transparent py-4 pl-3.5 pr-12 text-sm font-medium text-[#202722] placeholder:text-[#727A73]/60 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-4 flex size-7 items-center justify-center rounded-full bg-[#F0EBE2] text-[#727A73] hover:text-[#202722]"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Secondary Popover Filters & Sorting Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {/* Primary Type Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {TYPE_OPTIONS.map((item) => {
                const active = selectedType === item.value
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setSelectedType(item.value)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide transition-all ${
                      active
                        ? 'bg-[#202722] text-[#F7F7F3] shadow-xs'
                        : 'border border-[#F0EBE2] bg-white text-[#727A73] hover:border-[#284B3C]/30 hover:text-[#202722]'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>

            {/* Filter Dropdowns (2-col clean grid on mobile, inline flex on sm+) */}
            <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
              {/* Budget Popover */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setBudgetOpen(!budgetOpen)
                    setSharingOpen(false)
                    setFoodOpen(false)
                    setSortOpen(false)
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                    selectedBudget !== 'all'
                      ? 'border-[#284B3C] bg-[#E8EFE8] text-[#284B3C]'
                      : 'border-[#F0EBE2] bg-white text-[#727A73] hover:text-[#202722]'
                  }`}
                >
                  <span>{activeBudgetLabel}</span>
                  <ChevronDown size={13} className={`transition-transform ${budgetOpen ? 'rotate-180' : ''}`} />
                </button>

                {budgetOpen && (
                  <div className="absolute left-0 top-full z-30 mt-2 w-48 overflow-hidden rounded-2xl border border-[#F0EBE2] bg-white p-1.5 shadow-xl">
                    {BUDGET_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setSelectedBudget(opt.value)
                          setBudgetOpen(false)
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          selectedBudget === opt.value
                            ? 'bg-[#E8EFE8] text-[#284B3C] font-bold'
                            : 'text-[#727A73] hover:bg-[#F7F7F3] hover:text-[#202722]'
                        }`}
                      >
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Room Sharing Popover */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setSharingOpen(!sharingOpen)
                    setBudgetOpen(false)
                    setFoodOpen(false)
                    setSortOpen(false)
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                    selectedSharing !== 'all'
                      ? 'border-[#284B3C] bg-[#E8EFE8] text-[#284B3C]'
                      : 'border-[#F0EBE2] bg-white text-[#727A73] hover:text-[#202722]'
                  }`}
                >
                  <span>{activeSharingLabel}</span>
                  <ChevronDown size={13} className={`transition-transform ${sharingOpen ? 'rotate-180' : ''}`} />
                </button>

                {sharingOpen && (
                  <div className="absolute left-0 top-full z-30 mt-2 w-48 overflow-hidden rounded-2xl border border-[#F0EBE2] bg-white p-1.5 shadow-xl">
                    {SHARING_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setSelectedSharing(opt.value)
                          setSharingOpen(false)
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          selectedSharing === opt.value
                            ? 'bg-[#E8EFE8] text-[#284B3C] font-bold'
                            : 'text-[#727A73] hover:bg-[#F7F7F3] hover:text-[#202722]'
                        }`}
                      >
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Meal Plan Popover */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setFoodOpen(!foodOpen)
                    setBudgetOpen(false)
                    setSharingOpen(false)
                    setSortOpen(false)
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                    selectedFood !== 'all'
                      ? 'border-[#284B3C] bg-[#E8EFE8] text-[#284B3C]'
                      : 'border-[#F0EBE2] bg-white text-[#727A73] hover:text-[#202722]'
                  }`}
                >
                  <span>{activeFoodLabel}</span>
                  <ChevronDown size={13} className={`transition-transform ${foodOpen ? 'rotate-180' : ''}`} />
                </button>

                {foodOpen && (
                  <div className="absolute left-0 top-full z-30 mt-2 w-52 overflow-hidden rounded-2xl border border-[#F0EBE2] bg-white p-1.5 shadow-xl">
                    {FOOD_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setSelectedFood(opt.value)
                          setFoodOpen(false)
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          selectedFood === opt.value
                            ? 'bg-[#E8EFE8] text-[#284B3C] font-bold'
                            : 'text-[#727A73] hover:bg-[#F7F7F3] hover:text-[#202722]'
                        }`}
                      >
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Sort Popover */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setSortOpen(!sortOpen)
                    setBudgetOpen(false)
                    setSharingOpen(false)
                    setFoodOpen(false)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F0EBE2] bg-white px-3.5 py-1.5 text-xs font-bold text-[#202722] hover:border-[#284B3C]/30"
                >
                  <ArrowUpDown size={12} className="text-[#D97757]" />
                  <span>{activeSortLabel}</span>
                  <ChevronDown size={13} className={`transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
                </button>

                {sortOpen && (
                  <div className="absolute right-0 top-full z-30 mt-2 w-52 overflow-hidden rounded-2xl border border-[#F0EBE2] bg-white p-1.5 shadow-xl">
                    {SORT_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setSelectedSort(opt.value)
                          setSortOpen(false)
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          selectedSort === opt.value
                            ? 'bg-[#E8EFE8] text-[#284B3C] font-bold'
                            : 'text-[#727A73] hover:bg-[#F7F7F3] hover:text-[#202722]'
                        }`}
                      >
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Reset button */}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold text-[#D97757] hover:text-[#C4713B]"
                >
                  <RotateCcw size={12} />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Results Counter */}
        <div className="mt-8 flex items-center justify-between border-b border-[#F0EBE2] pb-4 text-xs font-bold text-[#727A73]">
          <p>
            Showing <span className="text-[#202722]">{filteredStays.length}</span>{' '}
            {filteredStays.length === 1 ? 'property' : 'properties'} near MRU campus
          </p>
          <span className="text-[11px] font-medium text-[#727A73]/70">
            Maisammaguda & Dulapally zones
          </span>
        </div>

        {/* ————— 3. DISCOVERY GRID WITH ELEVATED PACING ————— */}
        {filteredStays.length === 0 ? (
          <div className="my-16 flex flex-col items-center justify-center rounded-3xl border border-[#F0EBE2] bg-white px-6 py-16 text-center shadow-xs">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-[#E8EFE8] text-[#284B3C]">
              <Search size={26} strokeWidth={1.8} />
            </div>
            <h2 className="mt-5 font-['Allerta_Stencil',sans-serif] text-2xl text-[#202722]">
              No stays match your criteria
            </h2>
            <p className="mt-2 max-w-sm text-xs text-[#727A73] leading-relaxed">
              Try adjusting your budget threshold, changing your room sharing filter, or resetting the preset.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#284B3C] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#203D32] transition-colors"
            >
              <RotateCcw size={13} />
              <span>Reset All Filters</span>
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {(isAuthenticated ? filteredStays : filteredStays.slice(0, 6)).map((stay, idx) => {
              const isSaved = savedIds.includes(stay.id)
              const approxWalkMins = Math.round(stay.distance * 12)

              return (
                <article
                  key={stay.id}
                  onClick={() => navigate(`/property/${stay.id}`)}
                  className="group relative flex cursor-pointer flex-col bg-white rounded-3xl border border-[#F0EBE2] overflow-hidden shadow-[0_4px_20px_-10px_rgba(32,39,34,0.06)] hover:border-[#284B3C]/30 transition-all hover:shadow-[0_8px_30px_-12px_rgba(40,75,60,0.12)]"
                >
                  {/* Media Container */}
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#E8EFE8]">
                    <Link
                      to={`/property/${stay.id}`}
                      aria-label={`View details for ${stay.name}`}
                      className="block h-full w-full"
                    >
                      <img
                        src={stay.image}
                        alt={stay.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />

                      {/* Subtle Vignette */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-75" />

                      {/* Campus Proximity Badge */}
                      <div className="absolute bottom-3.5 left-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#202722] shadow-sm backdrop-blur-md">
                        <Footprints size={12} className="text-[#D97757]" />
                        <span>~{approxWalkMins} min walk ({stay.distance} km)</span>
                      </div>
                    </Link>

                    {/* Bookmark Toggle */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        toggleSave(stay.id)
                      }}
                      aria-label={isSaved ? `Remove ${stay.name} from saved` : `Save ${stay.name}`}
                      className="absolute right-3.5 top-3.5 z-10 flex size-9 items-center justify-center rounded-full bg-white/90 text-[#202722] shadow-sm backdrop-blur-md transition-all hover:scale-110 active:scale-95"
                    >
                      <Heart
                        size={17}
                        className={isSaved ? 'fill-[#D97757] text-[#D97757]' : 'text-[#202722]'}
                      />
                    </button>
                  </div>

                  {/* Card Editorial Information */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      {/* Sub-label & Area */}
                      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#727A73]">
                        <span className="text-[#284B3C]">
                          {stay.type} • {stay.gender}
                        </span>
                        <span className="font-medium text-[#727A73]">
                          {stay.area.split(',')[0]}
                        </span>
                      </div>

                      {/* Property Title */}
                      <Link to={`/property/${stay.id}`} className="mt-2 block">
                        <h2 className="font-['Allerta_Stencil',sans-serif] text-xl leading-snug text-[#202722] transition-colors group-hover:text-[#284B3C]">
                          {stay.name}
                        </h2>
                      </Link>

                      {/* Room & Food Attributes */}
                      <div className="mt-2.5 flex items-center gap-2 text-xs font-semibold text-[#202722]">
                        <span>{stay.roomOptions}</span>
                      </div>

                      <div className="mt-1 flex items-center gap-1.5 text-xs text-[#727A73]">
                        <Utensils size={13} className="text-[#284B3C] shrink-0" />
                        <span className="truncate">{stay.food}</span>
                      </div>
                    </div>

                    {/* Bottom Pricing & CTA */}
                    <div className="mt-5 flex items-baseline justify-between border-t border-[#F0EBE2] pt-4">
                      <div>
                        <span className="font-['Allerta_Stencil',sans-serif] text-2xl text-[#202722]">
                          ₹{stay.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs font-semibold text-[#727A73]"> / mo</span>
                      </div>

                      <Link
                        to={`/property/${stay.id}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#284B3C] group-hover:translate-x-0.5 transition-transform"
                      >
                        <span>View stay</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}

        {/* Auth Growth Gate when browsing unauthenticated */}
        {!isAuthenticated && filteredStays.length > 6 && (
          <div className="mt-12 rounded-3xl border border-[#DCE5DD] bg-white p-8 text-center shadow-[0_16px_45px_-16px_rgba(18,43,32,0.14)] sm:p-10">
            <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#E1EAE2] text-[#223D2F]">
              <Lock size={22} />
            </div>
            <h2 className="mt-4 text-xl font-extrabold text-[#1C2E24] sm:text-2xl">
              {filteredStays.length - 6} more verified hostels &amp; PGs available
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-[#5C6A62]">
              Create a free student account or log in to unlock all {filteredStays.length} stays, view caretaker phone numbers, and get Google Maps directions.
            </p>
            <button
              type="button"
              onClick={() => navigate('/login?redirect=%2Fexplore')}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#223D2F] px-7 py-3 text-[13.5px] font-bold text-white transition-all hover:bg-[#192F24] active:scale-[0.98]"
            >
              <span>Log In / Sign Up to Unlock All</span>
              <ArrowRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}