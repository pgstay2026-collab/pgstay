import { useState, useEffect, useRef, useMemo } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  MapPin,
  Scale,
  Bookmark,
  User,
  X,
  ArrowRight,
  Compass,
  Star,
} from 'lucide-react'
import { useStays } from '../../utils/staysStore'
import { useNearbyStays } from '../../utils/geoLocation'
import type { StayType } from '../../data/stays'

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
}

type QuickChip = 'all' | StayType | 'under-8k'

const QUICK_CHIPS: Array<{ id: QuickChip; label: string }> = [
  { id: 'all', label: 'All Stays' },
  { id: 'Hostel', label: 'Hostels' },
  { id: 'PG', label: 'PGs' },
  { id: 'Co-living', label: 'Co-living' },
  { id: 'under-8k', label: 'Under ₹8,000' },
]

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const navigate = useNavigate()
  const [rawStays] = useStays()
  const { nearbyStays: stays } = useNearbyStays(rawStays)

  const [query, setQuery] = useState('')
  const [activeChip, setActiveChip] = useState<QuickChip>('all')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setActiveChip('all')
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [isOpen])

  const q = query.trim().toLowerCase()

  const matchedStays = useMemo(() => {
    return stays.filter((stay) => {
      const isPublished = !stay.status || stay.status === 'Published'
      if (!isPublished) return false

      if (activeChip === 'under-8k' && stay.price >= 8000) return false
      if (
        activeChip !== 'all' &&
        activeChip !== 'under-8k' &&
        stay.type !== activeChip
      ) {
        return false
      }

      if (!q) return true
      return (
        stay.name.toLowerCase().includes(q) ||
        stay.area.toLowerCase().includes(q) ||
        stay.type.toLowerCase().includes(q) ||
        stay.gender.toLowerCase().includes(q) ||
        stay.roomOptions.toLowerCase().includes(q) ||
        stay.food.toLowerCase().includes(q)
      )
    })
  }, [stays, activeChip, q])

  const shortcuts = useMemo(
    () =>
      [
        {
          id: 'nav-map',
          title: 'Open Interactive Nearby Map',
          category: 'Map',
          icon: MapPin,
          action: () => {
            navigate('/map')
            onClose()
          },
        },
        {
          id: 'nav-explore',
          title: 'Browse All 50+ Verified Stays',
          category: 'Explore',
          icon: Compass,
          action: () => {
            navigate('/explore')
            onClose()
          },
        },
        {
          id: 'nav-compare',
          title: 'Compare Shortlisted Stays',
          category: 'Tools',
          icon: Scale,
          action: () => {
            navigate('/compare')
            onClose()
          },
        },
        {
          id: 'nav-saved',
          title: 'Saved Properties',
          category: 'Saved',
          icon: Bookmark,
          action: () => {
            navigate('/saved')
            onClose()
          },
        },
        {
          id: 'nav-profile',
          title: 'Profile & Preferences',
          category: 'Account',
          icon: User,
          action: () => {
            navigate('/profile')
            onClose()
          },
        },
      ].filter((item) => {
        if (!q) return true
        return (
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        )
      }),
    [navigate, onClose, q]
  )

  const visibleStays = matchedStays.slice(0, 6)
  const allItems = [
    ...visibleStays.map((stay) => ({
      id: `stay-${stay.id}`,
      type: 'stay' as const,
      data: stay,
    })),
    ...shortcuts.slice(0, 3).map((item) => ({
      id: item.id,
      type: 'shortcut' as const,
      data: item,
    })),
  ]

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, allItems.length))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex(
          (prev) => (prev - 1 + allItems.length) % Math.max(1, allItems.length)
        )
      } else if (e.key === 'Enter') {
        e.preventDefault()
        const selected = allItems[selectedIndex]
        if (selected) {
          if (selected.type === 'stay') {
            navigate(`/property/${selected.data.id}`)
            onClose()
          } else {
            selected.data.action()
          }
        }
      } else if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, allItems, selectedIndex, navigate, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-start justify-center px-4 pt-16 sm:pt-24">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0E1D15]/45 backdrop-blur-xs"
          />

          {/* Palette Dialog */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick search stays"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-[#DCE5DD] bg-white shadow-[0_28px_70px_-15px_rgba(18,43,32,0.35)]"
          >
            {/* Search Input Header (no ugly focus ring) */}
            <div className="flex items-center gap-3 border-b border-[#EDF1EE] px-5 py-4">
              <Search size={18} className="shrink-0 text-[#223D2F]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setSelectedIndex(0)
                }}
                placeholder="Search hostels, PGs, or areas near MRU..."
                className="w-full bg-transparent text-[15px] font-medium text-[#1C2E24] placeholder:text-[#8B9890] outline-none focus:outline-none focus-visible:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    inputRef.current?.focus()
                  }}
                  aria-label="Clear search"
                  className="rounded-full p-1 text-[#78867E] hover:bg-[#F2F5F2] hover:text-[#1C2E24]"
                >
                  <X size={15} />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-full border border-[#E5EAE6] px-2.5 py-1 text-[11px] font-bold text-[#5C6A62] hover:bg-[#F2F5F2]"
              >
                Esc
              </button>
            </div>

            {/* Quick Filter Chips */}
            <div className="flex flex-wrap items-center gap-1.5 border-b border-[#EDF1EE] bg-[#FAFBF9] px-5 py-2.5">
              {QUICK_CHIPS.map((chip) => {
                const active = activeChip === chip.id
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => {
                      setActiveChip(chip.id)
                      setSelectedIndex(0)
                    }}
                    className={`rounded-full px-3 py-1 text-[11.5px] font-bold transition-colors ${
                      active
                        ? 'bg-[#223D2F] text-white'
                        : 'bg-white text-[#4F5D55] border border-[#E5EAE6] hover:border-[#223D2F]/35'
                    }`}
                  >
                    {chip.label}
                  </button>
                )
              })}
            </div>

            {/* Scrollable Results */}
            <div className="max-h-[360px] overflow-y-auto p-2.5">
              {allItems.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-sm font-bold text-[#1C2E24]">
                    No stays found for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-[#78867E]">
                    Try &ldquo;Maisammaguda&rdquo;, &ldquo;Hostel&rdquo;, or clear the filter.
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  {visibleStays.length > 0 && (
                    <p className="px-3 pb-1 pt-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-[#78867E]">
                      Accommodations Near You ({matchedStays.length})
                    </p>
                  )}

                  {visibleStays.map((stay, idx) => {
                    const isSelected = selectedIndex === idx
                    return (
                      <button
                        key={stay.id}
                        type="button"
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={() => {
                          navigate(`/property/${stay.id}`)
                          onClose()
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors ${
                          isSelected ? 'bg-[#E8F0EA]' : 'hover:bg-[#F7F7F3]'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <img
                            src={stay.image}
                            alt={stay.name}
                            className="size-11 shrink-0 rounded-xl object-cover"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="truncate text-[14px] font-extrabold text-[#1C2E24]">
                                {stay.name}
                              </span>
                              <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#223D2F] border border-[#DCE5DD]">
                                {stay.type}
                              </span>
                            </div>
                            <p className="mt-0.5 flex items-center gap-2 truncate text-[12px] text-[#5C6A62]">
                              <span>{stay.area}</span>
                              <span>•</span>
                              <span>{stay.distance} km</span>
                              <span>•</span>
                              <span className="inline-flex items-center gap-0.5 font-semibold text-[#1C2E24]">
                                <Star size={11} className="fill-[#EAB308] text-[#EAB308]" />
                                {stay.rating}
                              </span>
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          <span className="text-[14px] font-extrabold text-[#1C2E24]">
                            ₹{stay.price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[11px] font-medium text-[#78867E]">
                            /mo
                          </span>
                        </div>
                      </button>
                    )
                  })}

                  {shortcuts.length > 0 && (
                    <p className="px-3 pb-1 pt-3 text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-[#78867E]">
                      Quick Navigation
                    </p>
                  )}

                  {shortcuts.slice(0, 3).map((item, sIdx) => {
                    const globalIdx = visibleStays.length + sIdx
                    const isSelected = selectedIndex === globalIdx
                    const Icon = item.icon
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setSelectedIndex(globalIdx)}
                        onClick={item.action}
                        className={`flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left transition-colors ${
                          isSelected ? 'bg-[#E8F0EA]' : 'hover:bg-[#F7F7F3]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex size-8 items-center justify-center rounded-xl bg-[#E1EAE2] text-[#223D2F]">
                            <Icon size={15} />
                          </div>
                          <span className="text-[13.5px] font-bold text-[#1C2E24]">
                            {item.title}
                          </span>
                        </div>
                        <ArrowRight size={14} className="text-[#5C6A62]" />
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-[#EDF1EE] bg-[#FAFBF9] px-5 py-2.5 text-[11px] font-medium text-[#78867E]">
              <div className="flex items-center gap-3">
                <span>
                  <kbd className="rounded border border-[#DCE5DD] bg-white px-1.5 py-0.5 font-bold text-[#1C2E24]">
                    ↑↓
                  </kbd>{' '}
                  Navigate
                </span>
                <span>
                  <kbd className="rounded border border-[#DCE5DD] bg-white px-1.5 py-0.5 font-bold text-[#1C2E24]">
                    ↵
                  </kbd>{' '}
                  Open
                </span>
              </div>
              <span className="font-bold text-[#223D2F]">PGStay Fast Discovery</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  )
}
