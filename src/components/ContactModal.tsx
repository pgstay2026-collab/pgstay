import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Lock,
  Phone,
  MapPin,
  ArrowRight,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react'
import type { Stay } from '../data/stays'

interface Props {
  stay: Stay | null
  onClose: () => void
}

export default function ContactModal({ stay, onClose }: Props) {
  const [quickVisitRequested, setQuickVisitRequested] = useState(false)
  const [preferredDay, setPreferredDay] = useState('This Saturday')
  const [whatsappNumber, setWhatsappNumber] = useState('')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = stay ? 'hidden' : ''
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [stay, onClose])

  const handleQuickVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setQuickVisitRequested(true)
  }

  return (
    <AnimatePresence>
      {stay && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 p-4 backdrop-blur-xs sm:items-center font-['Manrope',sans-serif]"
          role="dialog"
          aria-modal="true"
          aria-label={`Contact ${stay.name}`}
        >
          <span className="sr-only">Press Escape to close</span>
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl border border-[#F0EBE2]"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex size-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition-colors hover:bg-black/70"
            >
              <X size={15} />
            </button>

            {/* Header Image */}
            <div className="relative h-36 w-full overflow-hidden bg-[#203D32]">
              <img src={stay.image} alt={stay.name} className="h-full w-full object-cover opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#D97757]">
                  <BadgeCheck size={11} /> Verified Campus Listing
                </span>
                <h3 className="font-['Allerta_Stencil',sans-serif] text-lg leading-tight truncate">
                  {stay.name}
                </h3>
                <p className="text-[11px] text-white/80 flex items-center gap-1 mt-0.5">
                  <MapPin size={11} className="text-[#D97757]" />
                  <span>{stay.area} • {stay.distance} km from MRU Gate</span>
                </p>
              </div>
            </div>

            <div className="p-6 space-y-4">
              
              {!quickVisitRequested ? (
                <>
                  {/* Caretaker Passport Card */}
                  <div className="rounded-2xl border border-[#F0EBE2] bg-[#F7F7F3] p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-full bg-[#284B3C] text-xs font-bold text-white shadow-xs">
                          {stay.manager?.name
                            ? stay.manager.name
                                .split(' ')
                                .map((w) => w[0])
                                .slice(0, 2)
                                .join('')
                            : 'HM'}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#202722]">
                            {stay.manager?.name || 'Hostel Caretaker'}
                          </p>
                          <p className="text-[10px] font-semibold text-[#284B3C] flex items-center gap-1">
                            <Clock size={10} />
                            <span>Replies in ~10 mins on WhatsApp</span>
                          </p>
                        </div>
                      </div>

                      <span className="text-[10px] font-bold text-[#D97757] uppercase bg-[#F0EBE2] px-2 py-0.5 rounded-full">
                        Zero Broker
                      </span>
                    </div>

                    <div className="pt-2 border-t border-[#F0EBE2] flex items-center justify-between text-xs">
                      <span className="text-[#727A73]">Direct Cell:</span>
                      <span className="font-bold tracking-widest text-[#202722]">
                        {stay.manager?.phone ? stay.manager.phone.slice(0, 7) + ' ••••' : '+91 98••• •••••'}
                      </span>
                    </div>
                  </div>

                  {/* 1-Tap Quick Visit Request Form */}
                  <form onSubmit={handleQuickVisitSubmit} className="space-y-3">
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-[#727A73] block mb-1">
                        Schedule a Free Walkthrough Visit:
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {['This Saturday', 'Tomorrow Evening'].map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setPreferredDay(slot)}
                            className={`py-2 px-3 rounded-xl text-xs font-bold border text-center transition-all ${
                              preferredDay === slot
                                ? 'bg-[#284B3C] text-white border-[#284B3C] shadow-xs'
                                : 'bg-[#F7F7F3] text-[#727A73] border-[#F0EBE2] hover:text-[#202722]'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <input
                        type="tel"
                        required
                        placeholder="Your WhatsApp number (e.g. 98123 45678)"
                        value={whatsappNumber}
                        onChange={(e) => setWhatsappNumber(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#F0EBE2] bg-[#F7F7F3] text-xs font-medium text-[#202722] focus:bg-white focus:outline-none focus:border-[#284B3C]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-2xl bg-[#284B3C] hover:bg-[#203D32] text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-all"
                    >
                      Request Visit Slot
                    </button>
                  </form>

                  <div className="relative py-1">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-[#F0EBE2]" />
                    </div>
                    <div className="relative flex justify-center text-[10px] uppercase font-bold text-[#727A73]">
                      <span className="bg-white px-3">or full member access</span>
                    </div>
                  </div>

                  <Link
                    to="/login"
                    className="flex h-10 w-full items-center justify-center gap-1.5 rounded-2xl border border-[#F0EBE2] text-xs font-bold text-[#202722] hover:bg-[#F7F7F3] transition-colors"
                  >
                    <span>Log In to Unlock Direct Calling Number</span>
                    <ArrowRight size={13} />
                  </Link>
                </>
              ) : (
                <div className="py-6 text-center space-y-3">
                  <div className="size-12 rounded-full bg-[#E8EFE8] text-[#284B3C] flex items-center justify-center mx-auto">
                    <CheckCircle2 size={24} />
                  </div>
                  <h4 className="font-['Allerta_Stencil',sans-serif] text-lg text-[#202722]">
                    Visit Slot Reserved!
                  </h4>
                  <p className="text-xs text-[#727A73] leading-relaxed max-w-xs mx-auto">
                    The caretaker at <strong>{stay.name}</strong> will text your WhatsApp with gate directions for {preferredDay}.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 px-6 py-2 rounded-full bg-[#284B3C] text-xs font-bold text-white shadow-xs"
                  >
                    Done
                  </button>
                </div>
              )}

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
