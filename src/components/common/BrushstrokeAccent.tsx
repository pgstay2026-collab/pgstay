import React from 'react'

export interface BrushstrokeAccentProps {
  variant?: 'underline' | 'wash' | 'swoosh' | 'flourish'
  color?: 'forest' | 'sage' | 'coral' | 'sand'
  className?: string
}

export const BrushstrokeAccent: React.FC<BrushstrokeAccentProps> = ({
  variant = 'underline',
  color = 'sage',
  className = '',
}) => {
  const colorMap = {
    forest: '#284B3C',
    sage: '#A8C2B3',
    coral: '#D97757',
    sand: '#E3D7C5',
  }

  const strokeColor = colorMap[color] || colorMap.sage

  if (variant === 'underline') {
    return (
      <svg
        viewBox="0 0 260 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`inline-block pointer-events-none select-none ${className}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Expressive painterly underline stroke with variable thickness */}
        <path
          d="M3 13.5C38.4 8.2 92.1 4.5 168.3 7.8C202.6 9.3 238.1 11.7 257 14.2C218.4 17.1 154.6 18.5 98.2 17.2C54.8 16.2 18.5 15.1 4.2 13.9"
          fill={strokeColor}
          fillOpacity="0.88"
        />
        <path
          d="M12 11C65.5 6.5 142.3 5.8 245 10.8C210.2 13.2 128.6 14.5 22 12.8"
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />
      </svg>
    )
  }

  if (variant === 'wash') {
    return (
      <svg
        viewBox="0 0 380 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`pointer-events-none select-none ${className}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Multi-layered soft organic wash */}
        <path
          d="M24 68C68 28 198 12 342 42C365 82 328 142 225 156C112 172 26 138 24 68Z"
          fill={strokeColor}
          fillOpacity="0.14"
        />
        <path
          d="M58 76C115 42 245 32 332 62C298 122 182 142 82 126C45 120 38 92 58 76Z"
          fill={strokeColor}
          fillOpacity="0.22"
        />
        <path
          d="M102 85C160 55 240 50 302 75C268 112 178 122 118 108C92 102 88 92 102 85Z"
          fill={strokeColor}
          fillOpacity="0.16"
        />
      </svg>
    )
  }

  if (variant === 'swoosh') {
    return (
      <svg
        viewBox="0 0 180 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`inline-block pointer-events-none select-none ${className}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M6 34C44 14 112 8 174 22C136 32 72 38 18 36"
          stroke={strokeColor}
          strokeWidth="5"
          strokeLinecap="round"
          strokeOpacity="0.75"
        />
      </svg>
    )
  }

  if (variant === 'flourish') {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`inline-block pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        <path
          d="M8 24C16 12 32 10 40 22C32 34 18 36 8 24Z"
          fill={strokeColor}
          fillOpacity="0.25"
        />
        <circle cx="24" cy="24" r="4" fill={strokeColor} fillOpacity="0.7" />
      </svg>
    )
  }

  return null
}

export default BrushstrokeAccent

