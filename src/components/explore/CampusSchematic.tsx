import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Navigation, ArrowRight, Sparkles, Footprints, IndianRupee, Heart } from 'lucide-react'
import { STAYS, type Stay } from '../../data/stays'
import { useSavedStays } from '../../utils/savedStays'

interface CampusSchematicProps {
  selectedStayId?: string | null
  onSelectStay: (stay: Stay) => void
}

// Fixed schematic coordinates positioned along realistic radial commute corridors from MRU Gate
const SCHEMATIC_NODES: Array<{
  stayId: string
  x: number // percentage 0-100
  y: number // percentage 0-100
  zone: 'Perimeter' | 'Surajkund' | 'Charmwood'
}> = [
  { stayId: 'mru-international-hostel', x: 42, y: 38, zone: 'Perimeter' },
  { stayId: 'vidyut-coliving', x: 58, y: 36, zone: 'Perimeter' },
  { stayId: 'aravalli-boys-pg', x: 26, y: 62, zone: 'Surajkund' },
  { stayId: 'meera-niwas-pg', x: 74, y: 64, zone: 'Charmwood' },
  { stayId: 'surajkund-residency', x: 80, y: 44, zone: 'Charmwood' },
  { stayId: 'the-study-nest', x: 22, y: 78, zone: 'Surajkund' },
]

export const CampusSchematic: React.FC<CampusSchematicProps> = ({
  selectedStayId,
  onSelectStay,
}) => {
  const [hoveredStayId, setHoveredStayId] = useState<string | null>(null)
  const [savedIds, toggleSave] = useSavedStays()

  const activeStayId = hoveredStayId || selectedStayId || 'mru-international-hostel'
  const activeStay = STAYS.find((s) => s.id === activeStayId) || STAYS[0]

  return (
    <div className="relative rounded-3xl bg-white border border-[#F0EBE2] p-5 sm:p-7 shadow-[0_8px_30px_-12px_rgba(32,39,34,0.06)] overflow-hidden">
      
      {/* Schematic Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#F0EBE2]">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-full bg-[#E8EFE8] text-[#284B3C]">
              <Navigation size={13} strokeWidth={2.5} />
            </span>
            <h3 className="font-['Allerta_Stencil',sans-serif] text-lg sm:text-xl text-[#202722]">
              Campus Commute Schematic
            </h3>
          </div>
          <p className="text-xs text-[#727A73] mt-0.5">
            Interactive spatial overview of recorded student stays relative to MRU Main Gate.
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-[11px] font-semibold text-[#727A73]">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[#284B3C]" />
            <span>&lt;0.8 km (Walkable)</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[#D97757]" />
            <span>&gt;1.0 km (Short Auto)</span>
          </span>
        </div>
      </div>

      {/* Main Schematic Graphic Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-6">
        
        {/* Interactive Vector Canvas (8 Cols) */}
        <div className="relative lg:col-span-8 aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl bg-[#F7F7F3] border border-[#F0EBE2] overflow-hidden select-none">
          
          {/* Subtle Grid Lines */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'radial-gradient(#203D32 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          {/* SVG Radial Distance Orbits */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 450">
            {/* 0.5 km Orbit */}
            <circle
              cx="400"
              cy="200"
              r="100"
              fill="none"
              stroke="#A8C2B3"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              opacity="0.6"
            />
            <text x="400" y="92" textAnchor="middle" fill="#727A73" fontSize="10" fontWeight="700">
              0.5 KM RADIUS (~5 MIN WALK)
            </text>

            {/* 1.0 km Orbit */}
            <circle
              cx="400"
              cy="200"
              r="180"
              fill="none"
              stroke="#A8C2B3"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              opacity="0.4"
            />
            <text x="400" y="14" textAnchor="middle" fill="#727A73" fontSize="10" fontWeight="700">
              1.0 KM RADIUS (~11 MIN WALK)
            </text>

            {/* 1.5 km Orbit */}
            <circle
              cx="400"
              cy="200"
              r="245"
              fill="none"
              stroke="#E3D7C5"
              strokeWidth="1"
              strokeDasharray="4 6"
              opacity="0.5"
            />

            {/* Radial Pathway Guidelines */}
            <line x1="400" y1="200" x2="160" y2="380" stroke="#E3D7C5" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="400" y1="200" x2="680" y2="340" stroke="#E3D7C5" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="400" y1="200" x2="400" y2="20" stroke="#E3D7C5" strokeWidth="1" strokeDasharray="3 3" />

            {/* Zone Label Watermarks */}
            <text x="210" y="320" fill="#727A73" opacity="0.45" fontSize="11" fontWeight="800" letterSpacing="1">
              SURAJKUND CORRIDOR
            </text>
            <text x="540" y="310" fill="#727A73" opacity="0.45" fontSize="11" fontWeight="800" letterSpacing="1">
              CHARMWOOD & ANSAL
            </text>
            <text x="330" y="140" fill="#727A73" opacity="0.45" fontSize="11" fontWeight="800" letterSpacing="1">
              SECTOR 43 PERIMETER
            </text>
          </svg>

          {/* Central Anchor: MRU Campus Gate */}
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20 pointer-events-none"
            style={{ left: '50%', top: '44%' }}
          >
            <div className="size-11 rounded-2xl bg-[#284B3C] text-white flex items-center justify-center shadow-lg border-2 border-white">
              <span className="font-['Allerta_Stencil',sans-serif] text-xs font-bold">MRU</span>
            </div>
            <span className="mt-1 px-2 py-0.5 rounded-full bg-white/95 border border-[#F0EBE2] text-[10px] font-bold text-[#202722] shadow-xs uppercase tracking-wider whitespace-nowrap">
              Main Gate
            </span>
          </div>

          {/* Interactive Accommodation Pins */}
          {SCHEMATIC_NODES.map((node) => {
            const stay = STAYS.find((s) => s.id === node.stayId)
            if (!stay) return null

            const isSelected = activeStayId === stay.id
            const isClosest = stay.distance <= 0.6

            return (
              <div
                key={stay.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-30"
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
              >
                <button
                  type="button"
                  onClick={() => onSelectStay(stay)}
                  onMouseEnter={() => setHoveredStayId(stay.id)}
                  onMouseLeave={() => setHoveredStayId(null)}
                  className={`group relative flex items-center justify-center transition-all ${
                    isSelected ? 'scale-125 z-40' : 'hover:scale-115'
                  }`}
                  aria-label={`Select ${stay.name}`}
                >
                  {/* Subtle Pulse ring on selected */}
                  {isSelected && (
                    <span className="absolute -inset-2 rounded-full bg-[#284B3C]/20 animate-ping" />
                  )}

                  {/* Marker Circle */}
                  <span
                    className={`size-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white shadow-md transition-colors ${
                      isSelected
                        ? 'bg-[#284B3C] text-white ring-2 ring-[#284B3C]'
                        : isClosest
                        ? 'bg-[#A8C2B3] text-[#202722] hover:bg-[#284B3C] hover:text-white'
                        : 'bg-[#D97757] text-white hover:bg-[#284B3C]'
                    }`}
                  >
                    {stay.name.charAt(0)}
                  </span>

                  {/* Floating Micro-pill on hover/selected */}
                  <span
                    className={`absolute bottom-full mb-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-[#202722] text-white text-[10px] font-semibold whitespace-nowrap pointer-events-none transition-opacity ${
                      isSelected ? 'opacity-100 shadow-md' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {stay.name.split(' ')[0]} • {stay.distance}km
                  </span>
                </button>
              </div>
            )
          })}
        </div>

        {/* Selected Stay Mini-Dossier (4 Cols) */}
        <div className="lg:col-span-4 bg-[#F7F7F3] rounded-2xl p-5 border border-[#F0EBE2] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#727A73]">
              <span className="text-[#284B3C]">{activeStay.type} • {activeStay.gender}</span>
              <span>{activeStay.distance} km from Gate</span>
            </div>

            <h4 className="font-['Allerta_Stencil',sans-serif] text-xl text-[#202722] mt-1.5 leading-snug">
              {activeStay.name}
            </h4>

            <p className="text-xs text-[#727A73] mt-1">
              {activeStay.area}
            </p>

            <div className="mt-3.5 pt-3.5 border-t border-[#F0EBE2] space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[#202722] font-semibold">
                <Footprints size={13} className="text-[#D97757]" />
                <span>{activeStay.commute.walkMinutes} minutes walk to campus</span>
              </div>
              <div className="flex items-center gap-2 text-[#727A73]">
                <IndianRupee size={13} className="text-[#284B3C]" />
                <span>Starting ₹{activeStay.price.toLocaleString('en-IN')}/mo with {activeStay.food}</span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3.5 border-t border-[#F0EBE2] flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => toggleSave(activeStay.id)}
              className="px-3 py-1.5 rounded-full border border-[#F0EBE2] bg-white text-xs font-bold text-[#202722] hover:border-[#284B3C]/30 flex items-center gap-1.5"
            >
              <Heart
                size={13}
                className={savedIds.includes(activeStay.id) ? 'fill-[#D97757] text-[#D97757]' : 'text-[#727A73]'}
              />
              <span>{savedIds.includes(activeStay.id) ? 'Saved' : 'Shortlist'}</span>
            </button>

            <Link
              to={`/property/${activeStay.id}`}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#284B3C] text-white text-xs font-bold hover:bg-[#203D32] transition-colors"
            >
              <span>View Stay</span>
              <ArrowRight size={12} />
            </Link>
          </div>
        </div>

      </div>

      {/* Schematic Geographic Disclaimer */}
      <div className="mt-4 pt-3 border-t border-[#F0EBE2] text-[11px] text-[#727A73]/70 font-medium text-center">
        * Schematic discovery map. Distances reflect actual recorded walking paths from MRU Main Gate, not scale geography.
      </div>
    </div>
  )
}

export default CampusSchematic

