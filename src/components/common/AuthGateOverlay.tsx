import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Lock } from 'lucide-react'

interface AuthGateOverlayProps {
  isAuthenticated: boolean
  title: string
  description?: string
  redirectTo?: string
  children: ReactNode
}

export function AuthGateOverlay({
  isAuthenticated,
  title,
  description = 'Create a free student account or log in to unlock full hostel details, amenities, and caretaker contact.',
  redirectTo,
  children,
}: AuthGateOverlayProps) {
  const navigate = useNavigate()

  if (isAuthenticated) {
    return <>{children}</>
  }

  const target = redirectTo
    ? `/login?redirect=${encodeURIComponent(redirectTo)}`
    : '/login'

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#DCE5DD] bg-white/50 p-2 sm:p-4">
      {/* Blurred preview content */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none opacity-60 blur-[6px]"
      >
        {children}
      </div>

      {/* Frosted lock overlay */}
      <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#F7F7F3]/55 p-5 backdrop-blur-[2px]">
        <div className="w-full max-w-sm rounded-3xl border border-[#DCE5DD] bg-white p-6 text-center shadow-[0_20px_50px_-15px_rgba(18,43,32,0.22)]">
          <div className="mx-auto flex size-11 items-center justify-center rounded-2xl bg-[#E1EAE2] text-[#223D2F]">
            <Lock size={20} />
          </div>
          <h3 className="mt-3.5 text-[16px] font-extrabold text-[#1C2E24]">
            {title}
          </h3>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#5C6A62]">
            {description}
          </p>
          <button
            type="button"
            onClick={() => navigate(target)}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#223D2F] px-5 py-2.5 text-[13px] font-bold text-white transition-all hover:bg-[#192F24] active:scale-[0.98]"
          >
            <span>Log In / Sign Up</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
