import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  MapPin,
  ExternalLink,
  Scale,
  Bookmark,
  User,
  ShieldCheck,
  X,
  Compass,
  UtensilsCrossed,
  Sparkles,
  ArrowRight,
} from 'lucide-react'
import { useStays } from '../../utils/staysStore'
import { type Stay } from '../../data/stays'

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const navigate = useNavigate()
  const [stays] = useStays()
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  // Filter stays based on query
  const q = query.trim().toLowerCase()

  const matchedStays = stays.filter((stay) => {
    if (!q) return true
    return (
      stay.name.toLowerCase().includes(q) ||
      stay.area.toLowerCase().includes(q) ||
      stay.type.toLowerCase().includes(q) ||
      stay.gender.toLowerCase().includes(q) ||
      stay.roomOptions.toLowerCase().includes(q) ||
      stay.food.toLowerCase().includes(q) ||
      (stay.inclusions && stay.inclusions.some((inc: string) => inc.toLowerCase().includes(q))) ||
      `under ${stay.price}`.includes(q) ||
      `₹${stay.price}`.includes(q)
    )
  })

  // Quick navigation shortcuts
  const staticShortcuts = [
    {
      id: 'explore-closest',
      title: 'Stays closest to MRU Campus (< 5 min walk)',
      category: 'Quick Filter',
      icon: MapPin,
      action: () => {
        navigate('/explore?priority=closest')
        onClose()
      },
    },
    {
      id: 'explore-budget',
      title: 'Budget stays under ₹8,000 / month',
      category: 'Quick Filter',
      icon: Sparkles,
      action: () => {
        navigate('/explore?priority=budget')
        onClose()
      },
    },
    {
      id: 'explore-food',
      title: 'Stays with 3 fresh daily meals included',
      category: 'Quick Filter',
      icon: UtensilsCrossed,
      action: () => {
        navigate('/explore?priority=food')
        onClose()
      },
    },
    {
      id: 'nav-compare',
      title: 'Side-by-side Stay Comparison',
      category: 'Navigation',
      icon: Scale,
      action: () => {
        navigate('/compare')
        onClose()
      },
    },
    {
      id: 'nav-saved',
      title: 'Your Saved Stays & Visit Itinerary',
      category: 'Navigation',
      icon: Bookmark,
      action: () => {
        navigate('/saved')
        onClose()
      },
    },
    {
      id: 'nav-profile',
      title: 'Profile & Stay Preferences',
      category: 'Navigation',
      icon: User,
      action: () => {
        navigate('/profile')
        onClose()
      },
    },
  ].filter((item) => {
    if (!q) return true
    return item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
  })

  // Total navigable items
  const allItems = [
    ...matchedStays.slice(0, 5).map((stay) => ({
      id: `stay-${stay.id}`,
      type: 'stay' as const,
      data: stay,
    })),
    ...staticShortcuts.slice(0, 4).map((item) => ({
      id: item.id,
      type: 'shortcut' as const,
      data: item,
    })),
  ]

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, allItems.length))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + allItems.length) % Math.max(1, allItems.length))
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
        e.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, selectedIndex, allItems, navigate, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 pb-12">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#203D32]/40 backdrop-blur-sm transition-opacity"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-[#F0EBE2] bg-white shadow-2xl"
          >
            {/* Search Input Bar */}
            <div className="relative flex items-center border-b border-[#F0EBE2] px-4 py-3.5 bg-[#F7F7F3]/70">
              <Search className="size-5 text-[#284B3C] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setSelectedIndex(0)
                }}
                placeholder="Search stays, room types, or areas near MRU... (e.g. Maisammaguda, Single, < 8k)"
                className="w-full bg-transparent px-3 text-sm text-[#202722] placeholder:text-[#727A73]/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1 text-[#727A73] hover:bg-[#F0EBE2] hover:text-[#202722] transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Results Body */}
            <div className="max-h-[60vh] overflow-y-auto p-2.5 divide-y divide-[#F0EBE2]/60">
              {/* Properties Section */}
              {matchedStays.length > 0 && (
                <div className="pb-2">
                  <div className="px-3 pt-2 pb-1.5 text-[10.5px] font-bold uppercase tracking-widest text-[#727A73]">
                    Accommodations Near Campus ({matchedStays.length})
                  </div>
                  <div className="space-y-1">
                    {matchedStays.slice(0, 5).map((stay, idx) => {
                      const isSelected = selectedIndex === idx
                      return (
                        <div
                          key={stay.id}
                          onClick={() => {
                            navigate(`/property/${stay.id}`)
                            onClose()
                          }}
                          onMouseEnter={() => setSelectedIndex(idx)}
                          className={`group flex items-center justify-between rounded-xl p-2.5 cursor-pointer transition-all ${
                            isSelected ? 'bg-[#E8EFE8] text-[#284B3C]' : 'hover:bg-[#F7F7F3]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={stay.image}
                              alt={stay.name}
                              className="size-11 rounded-lg object-cover shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <h4 className="font-['Allerta_Stencil',sans-serif] text-sm text-[#202722] truncate">
                                  {stay.name}
                                </h4>
                                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-sm bg-white border border-[#F0EBE2] text-[#284B3C]">
                                  {stay.type}
                                </span>
                              </div>
                              <p className="text-xs text-[#727A73] truncate">
                                {stay.area} • {stay.distance} km from MRU • {stay.roomOptions}
                              </p>
                            </div>
                          </div>

                          <div className="text-right shrink-0 pl-3">
                            <span className="text-xs font-bold text-[#202722]">
                              ₹{stay.price.toLocaleString('en-IN')}
                            </span>
                            <span className="text-[10.5px] text-[#727A73]">/mo</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Quick Actions & Navigation Section */}
              {staticShortcuts.length > 0 && (
                <div className="pt-2">
                  <div className="px-3 pt-2 pb-1.5 text-[10.5px] font-bold uppercase tracking-widest text-[#727A73]">
                    Instant Actions & Filters
                  </div>
                  <div className="space-y-1">
                    {staticShortcuts.slice(0, 4).map((item, idx) => {
                      const adjustedIdx = Math.min(matchedStays.length, 5) + idx
                      const isSelected = selectedIndex === adjustedIdx
                      const Icon = item.icon
                      return (
                        <div
                          key={item.id}
                          onClick={item.action}
                          onMouseEnter={() => setSelectedIndex(adjustedIdx)}
                          className={`flex items-center justify-between rounded-xl px-3 py-2 cursor-pointer transition-all ${
                            isSelected ? 'bg-[#E8EFE8] text-[#284B3C]' : 'hover:bg-[#F7F7F3]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="flex size-7 items-center justify-center rounded-lg bg-white border border-[#F0EBE2] text-[#284B3C]">
                              <Icon size={14} />
                            </div>
                            <span className="text-xs font-semibold text-[#202722]">
                              {item.title}
                            </span>
                          </div>
                          <span className="text-[10.5px] font-bold text-[#727A73]">
                            {item.category}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Empty Search State */}
              {matchedStays.length === 0 && staticShortcuts.length === 0 && (
                <div className="py-10 text-center">
                  <p className="text-sm font-semibold text-[#202722]">No matching stays found</p>
                  <p className="mt-1 text-xs text-[#727A73]">
                    Try searching for "Maisammaguda", "Single", "Hostel", or "Under 9000"
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer with Keyboard Hint */}
            <div className="flex items-center justify-between border-t border-[#F0EBE2] bg-[#F7F7F3] px-4 py-2 text-[11px] text-[#727A73]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-[#F0EBE2] bg-white px-1.5 py-0.5 text-[10px] font-bold shadow-2xs">
                    ↑↓
                  </kbd>{' '}
                  Navigate
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-[#F0EBE2] bg-white px-1.5 py-0.5 text-[10px] font-bold shadow-2xs">
                    ↵
                  </kbd>{' '}
                  Select
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-[#F0EBE2] bg-white px-1.5 py-0.5 text-[10px] font-bold shadow-2xs">
                    Esc
                  </kbd>{' '}
                  Close
                </span>
              </div>
              <span className="font-semibold text-[#284B3C]">YAHIN Fast Discovery</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
