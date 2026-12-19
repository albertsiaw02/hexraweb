import React from 'react'
import { motion } from 'framer-motion'
import { DockerLogo, PostgresLogo } from './BrandLogos'

interface TechPartner {
  name: string
  icon: React.ReactNode
}

const TECH_LOGOS: TechPartner[] = [
  {
    name: 'PostgreSQL',
    icon: <PostgresLogo className="w-6 h-6 grayscale group-hover:grayscale-0 transition-all duration-250" />,
  },
  {
    name: 'React',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.65">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'Figma',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" />
        <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" />
        <path d="M12 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0Z" />
        <path d="M6 12a3 3 0 0 1 3-3h3v6H9a3 3 0 0 1-3-3Z" />
        <path d="M6 18a3 3 0 0 1 3-3h3v3a3 3 0 0 1-6 0Z" />
      </svg>
    ),
  },
  {
    name: 'AWS',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.5 14.5c-2 0-3.5-1.3-3.5-3.2 0-1.7 1.2-3.1 2.9-3.3C6.5 5.7 8.7 4 11.4 4c3 0 5.4 2.1 5.8 5 2 .3 3.3 1.7 3.3 3.4 0 1.8-1.5 3.1-3.5 3.1" />
        <path d="M5 18.5c4.2 2.2 9.8 2.2 14 0" />
        <path d="M16.5 17.5l2.5 1-1 2.4" />
      </svg>
    ),
  },
  {
    name: 'Expo',
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 18.5L10.9 6.2c.5-.9 1.7-.9 2.2 0l6.4 12.3" />
        <path d="M7.5 14.5L12 10l4.5 4.5" />
      </svg>
    ),
  },
  {
    name: 'Docker',
    icon: <DockerLogo className="w-6 h-6 grayscale group-hover:grayscale-0 transition-all duration-250" />,
  },
]

interface LogoStripProps {
  onOpenFigma?: () => void
  onOpenInfra?: () => void
}

export const LogoStrip: React.FC<LogoStripProps> = ({
  onOpenFigma,
  onOpenInfra,
}) => {
  return (
    <section
      aria-label="Core technology stack and partners"
      className="border-b border-white/45 py-8 sm:py-11 backdrop-blur-[22px]"
      style={{
        background: 'rgba(242, 248, 253, 0.42)',
        WebkitBackdropFilter: 'blur(22px) saturate(180%)',
        backdropFilter: 'blur(22px) saturate(180%)',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-5 gap-x-6 sm:gap-x-8 items-center justify-items-center">
          {TECH_LOGOS.map((logo, idx) => {
            const isFigma = logo.name === 'Figma' && !!onOpenFigma
            const isInfra =
              (logo.name === 'PostgreSQL' || logo.name === 'Docker') &&
              !!onOpenInfra
            const action = isFigma
              ? onOpenFigma
              : isInfra
                ? onOpenInfra
                : undefined

            return (
              <motion.div
                key={logo.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={action}
                role={action ? 'button' : undefined}
                tabIndex={action ? 0 : undefined}
                onKeyDown={
                  action
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          action()
                        }
                      }
                    : undefined
                }
                title={
                  isFigma
                    ? 'Open interactive Figma UI Studio'
                    : isInfra
                      ? 'Open Infrastructure & Database Pipeline'
                      : undefined
                }
                className={`group flex items-center gap-2.5 text-[#0F1115] opacity-50 hover:opacity-100 transition-opacity duration-250 select-none ${
                  action ? 'cursor-pointer hover:text-[#0B4F9F]' : 'cursor-default'
                }`}
              >
                <span className="transition-transform duration-250 group-hover:scale-110">
                  {logo.icon}
                </span>
                <span className="font-display font-semibold text-[15px] sm:text-[16px] tracking-[-0.02em]">
                  {logo.name}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
