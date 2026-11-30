interface LogoProps {
  /** 'dark' = pine wordmark for light backgrounds, 'light' = ivory wordmark for dark backgrounds */
  variant?: 'dark' | 'light'
  /** size of the square mark in px */
  markSize?: number
  className?: string
  href?: string
}

export default function Logo({ variant = 'dark', markSize = 36, className = '', href = '/' }: LogoProps) {
  const word = variant === 'dark' ? 'text-pine-900' : 'text-ivory-100'
  const sub = variant === 'dark' ? 'text-pine-600' : 'text-ivory-300'

  return (
    <a href={href} aria-label="YAHIN — home" className={`group inline-flex items-center gap-2.5 ${className}`}>
      {/* Brand mark: stencil Y with a doorway stem */}
      <svg width={markSize} height={markSize} viewBox="0 0 64 64" fill="none" aria-hidden="true" className="transition-transform duration-500 group-hover:rotate-3">
        <rect width="64" height="64" rx="15" className="fill-pine-800 group-hover:fill-pine-700 transition-colors duration-300" />
        <path d="M19.5 17.5 L32 36.5 L44.5 17.5" stroke="#F6F1E6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 36.5 V47.5" stroke="#C4713B" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`font-stencil text-[1.25rem] sm:text-[1.55rem] tracking-[0.06em] ${word}`}>YAHIN</span>
        <span className={`mt-0.5 sm:mt-1 text-[0.5rem] sm:text-[0.55rem] font-extrabold uppercase tracking-[0.26em] sm:tracking-[0.32em] ${sub}`}>Stay near MRU</span>
      </span>
    </a>
  )
}
