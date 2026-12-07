import React from 'react'

interface HexMarkProps {
  className?: string
  variant?: 'light' | 'dark' | 'lime'
}

export const HexMark: React.FC<HexMarkProps> = ({
  className = 'w-7 h-7',
  variant = 'light',
}) => {
  const strokeColor =
    variant === 'light'
      ? '#FFFFFF'
      : variant === 'lime'
        ? '#D4FF33'
        : '#0F1115'

  const accentFill =
    variant === 'light'
      ? '#D4FF33'
      : variant === 'lime'
        ? '#0F1115'
        : '#3898EC'

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer precision hexagon */}
      <path
        d="M18 2.5L31.4234 10.25V25.75L18 33.5L4.57661 25.75V10.25L18 2.5Z"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Architectural inner isometric ribs */}
      <path
        d="M18 18L31.2 10.4M18 18L4.8 10.4M18 18V33.2"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeOpacity="0.72"
      />
      {/* Core telemetry node */}
      <polygon
        points="18,12.8 22.5,15.4 22.5,20.6 18,23.2 13.5,20.6 13.5,15.4"
        fill={accentFill}
      />
    </svg>
  )
}
