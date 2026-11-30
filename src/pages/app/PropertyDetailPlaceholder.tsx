import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, MapPin, Heart, ShieldCheck } from 'lucide-react'
import { STAYS } from '../../data/stays'
import { useSavedStays } from '../../utils/savedStays'

export default function PropertyDetailPlaceholder() {
  const { id } = useParams<{ id: string }>()
  const stay = STAYS.find((s) => s.id === id) || STAYS[0]
  const [savedIds, toggleSave] = useSavedStays()
  const isSaved = savedIds.includes(stay.id)

  return (
    <div className="mx-auto max-w-5xl px-6 pt-8 pb-16 sm:px-8">
      {/* Back link */}
      <Link
        to="/explore"
        className="group inline-flex items-center gap-2 text-[13px] font-bold text-[#173627] hover:text-[#284B3C]"
      >
        <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
        <span>Back to Explore Stays</span>
      </Link>

      <div className="mt-6 overflow-hidden rounded-[2.5rem] border border-[#173627]/10 bg-[#FBF9F1] p-6 sm:p-10">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] bg-[#E3ECE4]">
          <img
            src={stay.image}
            alt={stay.name}
            className="h-full w-full object-cover object-center"
          />
          <button
            type="button"
            onClick={() => toggleSave(stay.id)}
            aria-label={isSaved ? 'Remove from saved' : 'Save stay'}
            className="absolute top-5 right-5 flex size-11 items-center justify-center rounded-full bg-white/90 text-[#173627] shadow-sm backdrop-blur-sm transition-transform hover:scale-110 active:scale-95"
          >
            <Heart
              size={20}
              className={isSaved ? 'fill-[#C4713B] text-[#C4713B]' : 'text-[#173627]'}
            />
          </button>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-baseline">
          <div>
            <div className="inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-widest text-[#C4713B]">
              <span>{stay.type}</span>
              <span>·</span>
              <span>{stay.gender}</span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <MapPin size={12} /> {stay.distance} km to MRU Gate
              </span>
            </div>
            <h1 className="mt-2 font-stencil text-3xl text-[#173627] sm:text-4xl">
              {stay.name}
            </h1>
            <p className="mt-1 text-[14px] text-body/70">{stay.area}</p>
          </div>

          <div className="text-left sm:text-right">
            <span className="font-stencil text-3xl text-[#173627]">
              ₹{stay.price.toLocaleString('en-IN')}
            </span>
            <span className="text-[12px] font-bold text-body/60"> / month</span>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-[#173627]/10 bg-white/80 p-6">
          <p className="text-[12px] font-bold uppercase tracking-wider text-[#284B3C]">
            Property Details View Coming Next
          </p>
          <p className="mt-2 text-[14px] leading-relaxed text-body/80">
            This screen is ready for the comprehensive property-details experience, including room photo galleries, meal menus, house rules, and verified student reviews.
          </p>
        </div>
      </div>
    </div>
  )
}
