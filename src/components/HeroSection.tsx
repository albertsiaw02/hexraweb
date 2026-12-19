import React, { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Star } from 'lucide-react'
import { HeroCarousel3D } from './HeroCarousel3D'

interface HeroSectionProps {
  onBookCall: () => void
  onOpenFigma: () => void
  onOpenInfra: () => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookCall,
  onOpenFigma,
  onOpenInfra,
}) => {
  const heroRef = useRef<HTMLElement>(null)

  // Normalized mouse coordinates (-0.5 to 0.5) for smooth telemetry parallax
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const smoothX = useSpring(mouseX, { stiffness: 75, damping: 22 })
  const smoothY = useSpring(mouseY, { stiffness: 75, damping: 22 })

  const gridX = useTransform(smoothX, [-0.5, 0.5], [-18, 18])
  const gridY = useTransform(smoothY, [-0.5, 0.5], [-14, 14])

  const orb1X = useTransform(smoothX, [-0.5, 0.5], [32, -32])
  const orb1Y = useTransform(smoothY, [-0.5, 0.5], [24, -24])

  const orb2X = useTransform(smoothX, [-0.5, 0.5], [-40, 40])
  const orb2Y = useTransform(smoothY, [-0.5, 0.5], [-28, 28])

  const circuitX = useTransform(smoothX, [-0.5, 0.5], [14, -14])
  const circuitY = useTransform(smoothY, [-0.5, 0.5], [10, -10])

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect()
    if (!rect) return
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(nx)
    mouseY.set(ny)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="px-2 sm:px-3 md:px-4 pt-2 sm:pt-3 md:pt-4"
    >
      <div
        className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] md:rounded-[38px] border border-white/35 pt-24 sm:pt-32 md:pt-36 pb-9 sm:pb-12 md:pb-14 shadow-[0_30px_80px_-24px_rgba(11,79,159,0.45)] backdrop-blur-[22px] saturate-150"
        style={{
          background:
            'linear-gradient(168deg, rgba(7,56,115,.88) 0%, rgba(11,79,159,.8) 26%, rgba(36,124,217,.76) 62%, rgba(56,152,236,.68) 82%, rgba(162,210,255,.62) 100%)',
        }}
      >
        {/* Layer 1: Interactive Perspective Dot-Grid */}
        <motion.div
          style={{ x: gridX, y: gridY }}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-12 opacity-40"
        >
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255, 255, 255, 0.55) 1.25px, transparent 1.25px)',
              backgroundSize: '28px 28px',
              maskImage:
                'radial-gradient(ellipse 80% 72% at 50% 42%, black 35%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 80% 72% at 50% 42%, black 35%, transparent 100%)',
              transform: 'perspective(900px) rotateX(22deg) scale(1.12)',
            }}
          />
        </motion.div>

        {/* Layer 2: Floating Volumetric Light Orbs */}
        <motion.div
          style={{ x: orb1X, y: orb1Y }}
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-20 w-[460px] h-[460px] rounded-full bg-[#3898EC]/45 blur-[110px]"
        />
        <motion.div
          style={{ x: orb2X, y: orb2Y }}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 -right-28 w-[520px] h-[520px] rounded-full bg-[#A2D2FF]/50 blur-[120px]"
        />
        <motion.div
          style={{ x: orb1X, y: orb2Y }}
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/3 w-[380px] h-[300px] rounded-full bg-[#D4FF33]/18 blur-[110px]"
        />

        {/* Layer 3: Faint Wireframe Circuit / Telemetry Mesh Lines */}
        <motion.svg
          style={{ x: circuitX, y: circuitY }}
          viewBox="0 0 1440 760"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-60 220 H220 L270 170 H520 M920 170 H1160 L1210 220 H1500"
            stroke="white"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <path
            d="M-40 480 H180 L240 540 H430 M1020 540 H1210 L1270 480 H1500"
            stroke="white"
            strokeWidth="1"
          />
          <path
            d="M360 -20 V110 L410 160 H1030 L1080 110 V-20"
            stroke="white"
            strokeWidth="0.9"
            strokeOpacity="0.65"
          />
          {/* Telemetry nodes */}
          <circle cx="270" cy="170" r="3.5" fill="#D4FF33" />
          <circle cx="1160" cy="170" r="3.5" fill="#D4FF33" />
          <circle cx="240" cy="540" r="3" fill="white" />
          <circle cx="1210" cy="540" r="3" fill="white" />
          <circle cx="410" cy="160" r="2.5" fill="white" />
          <circle cx="1030" cy="160" r="2.5" fill="white" />
        </motion.svg>

        {/* Bottom luminous atmospheric wash for 3D carousel depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#A2D2FF]/55 via-[#A2D2FF]/15 to-transparent"
        />

        {/* Hero Copy & CTAs */}
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-dark text-white/90 font-mono-label text-[10px] sm:text-[11px] mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#D4FF33] shadow-[0_0_8px_#D4FF33]" />
            <span>FULL-STACK ENGINEERING &amp; PRODUCT DESIGN STUDIO</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-display font-semibold text-white text-[32px] sm:text-[50px] md:text-[62px] leading-[1.07] sm:leading-[1.05] tracking-[-0.03em] max-w-[820px] mx-auto drop-shadow-[0_4px_24px_rgba(7,35,82,0.28)]"
          >
            Engineering scalable digital systems and interfaces.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-4 sm:mt-5 text-white/85 text-[14.5px] sm:text-[17px] leading-[1.6] max-w-[600px] mx-auto font-normal"
          >
            We architect resilient web platforms, native mobile apps, database
            infrastructure, and cohesive Figma design systems.
          </motion.p>

          {/* Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5 max-w-xs sm:max-w-none mx-auto"
          >
            <motion.a
              href="#work"
              whileHover={{ scale: 1.03, backgroundColor: 'rgba(255,255,255,0.24)' }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full glass-dark text-white font-mono-label text-[11px] sm:text-[12px] font-semibold transition-all"
            >
              VIEW WORK
            </motion.a>

            <motion.button
              type="button"
              onClick={onBookCall}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center justify-between sm:justify-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#D4FF33] hover:bg-[#dcff57] text-[#0F1115] font-mono-label text-[11px] sm:text-[12px] font-semibold shadow-[0_12px_30px_-6px_rgba(212,255,51,0.6)] transition-colors cursor-pointer"
            >
              <span>BOOK A CALL</span>
              <span className="w-8 h-8 rounded-full bg-[#0F1115] text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
              </span>
            </motion.button>
          </motion.div>
        </div>

        {/* Interactive 3D Curved Card Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.32 }}
          className="relative z-10 mt-7 sm:mt-10"
        >
          <HeroCarousel3D
            onOpenFigma={onOpenFigma}
            onOpenInfra={onOpenInfra}
          />
        </motion.div>

        {/* Subtle Trust Bar beneath 3D arc */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="relative z-10 mt-4 sm:mt-5 flex flex-col items-center justify-center gap-1.5 text-center px-4"
        >
          <p className="text-[12px] sm:text-[13px] font-medium text-[#0B2D59]/85 tracking-[-0.01em]">
            Trusted by founders and engineering teams worldwide
          </p>
          <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className="w-3.5 h-3.5 fill-[#D4FF33] text-[#0B4F9F]/40 drop-shadow-[0_1px_2px_rgba(11,79,159,0.3)]"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
