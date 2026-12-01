import { Link } from 'react-router-dom'

interface LogoProps {
  /** 'dark' = forest wordmark for light backgrounds, 'light' = ivory wordmark for dark backgrounds */
  variant?: 'dark' | 'light'
  /** size of the square mark in px */
  markSize?: number
  className?: string
  href?: string
}

export default function Logo({
  variant = 'dark',
  markSize = 34,
  className = '',
  href = '/',
}: LogoProps) {
  const isDark = variant === 'dark'
  const strokeMain = isDark ? '#1C2E24' : '#F7F7F3'
  const textMain = isDark ? 'text-[#1C2E24]' : 'text-[#F7F7F3]'
  const textAccent = isDark ? 'text-[#223D2F]' : 'text-[#A8C3B0]'

  return (
    <Link
      to={href}
      aria-label="PGStay — Home"
      className={`group inline-flex items-center gap-2.5 select-none ${className}`}
    >
      {/* PGStay Architectural House-Door Mark */}
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          className={isDark ? 'fill-[#E1EAE2]' : 'fill-[#284838]'}
        />
        <path
          d="M16 30L32 17L48 30V46C48 47.6569 46.6569 49 45 49H19C17.3431 49 16 47.6569 16 46V30Z"
          stroke={strokeMain}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path
          d="M27 49V37C27 35.3431 28.3431 34 30 34H34C35.6569 34 37 35.3431 37 37V49"
          stroke="#C4713B"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </svg>

      <span className="font-sans text-[1.2rem] font-extrabold tracking-[-0.03em] sm:text-[1.35rem]">
        <span className={textMain}>PG</span>
        <span className={textAccent}>Stay</span>
      </span>
    </Link>
  )
}
